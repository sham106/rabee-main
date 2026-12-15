import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Express, NextFunction, Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Session signing key from env, with secure random ephemeral fallback in memory
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12-hour driver shift session

// Confined server-side storage directory (uses /tmp on read-only serverless platforms like Vercel)
const DATA_DIR = process.env.VERCEL
  ? path.resolve(os.tmpdir(), 'rabee-data')
  : path.resolve(__dirname, '.data');
const DRIVER_CREDENTIAL_FILE = resolveConfinedPath(DATA_DIR, 'driver-auth.json');
const CONTACT_LOG_FILE = resolveConfinedPath(DATA_DIR, 'contact-enquiries.json');

function resolveConfinedPath(baseDir: string, fileName: string): string {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, fileName);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error('Invalid storage path resolution');
  }
  return resolvedTarget;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

interface StoredDriverCredential {
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface ContactEnquiryRecord {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}

function getEnvDriverCredentials(): { username: string; password: string } | null {
  const username = process.env.DRIVER_PORTAL_USERNAME?.trim() || '';
  const password = process.env.DRIVER_PORTAL_PASSWORD || '';
  if (username.length >= 3 && password.length >= 6) {
    return { username, password };
  }
  return null;
}

function readStoredDriverCredential(): StoredDriverCredential | null {
  try {
    if (!fs.existsSync(DRIVER_CREDENTIAL_FILE)) return null;
    const raw = fs.readFileSync(DRIVER_CREDENTIAL_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredDriverCredential>;
    if (
      typeof parsed.username === 'string' &&
      typeof parsed.salt === 'string' &&
      typeof parsed.passwordHash === 'string'
    ) {
      return parsed as StoredDriverCredential;
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasswordScrypt(password: string, saltHex: string): string {
  return crypto.scryptSync(password, saltHex, 64).toString('hex');
}

function safeTimingCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function getCredentialStatus(): {
  configured: boolean;
  source: 'env' | 'claimed' | 'unconfigured';
} {
  if (getEnvDriverCredentials()) {
    return { configured: true, source: 'env' };
  }
  if (readStoredDriverCredential()) {
    return { configured: true, source: 'claimed' };
  }
  return { configured: false, source: 'unconfigured' };
}

interface DriverTokenPayload {
  jti: string;
  sub: string;
  name: string;
  iat: number;
  exp: number;
}

const revokedTokenIds = new Map<string, number>();

function pruneRevokedTokens(): void {
  const nowSec = Math.floor(Date.now() / 1000);
  for (const [jti, exp] of revokedTokenIds.entries()) {
    if (exp <= nowSec) {
      revokedTokenIds.delete(jti);
    }
  }
}

function signDriverToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: DriverTokenPayload = {
    jti: crypto.randomUUID(),
    sub: username,
    name: 'RABEE Driver',
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifyDriverToken(token: string): DriverTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  if (!safeTimingCompare(providedSig, expectedSig)) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<DriverTokenPayload>;

    if (
      typeof decoded.jti !== 'string' ||
      typeof decoded.sub !== 'string' ||
      typeof decoded.exp !== 'number'
    ) {
      return null;
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (decoded.exp <= nowSec) {
      return null;
    }

    pruneRevokedTokens();
    if (revokedTokenIds.has(decoded.jti)) {
      return null;
    }

    return decoded as DriverTokenPayload;
  } catch {
    return null;
  }
}

const rateLimitBuckets = new Map<string, number[]>();

function createRateLimiter(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${req.path}:${ip}`;
    const now = Date.now();
    const cutoff = now - windowMs;
    const timestamps = (rateLimitBuckets.get(key) || []).filter((t) => t > cutoff);

    if (timestamps.length >= maxRequests) {
      res.status(429).json({
        success: false,
        message: 'Too many requests. Please wait a moment before trying again.',
      });
      return;
    }

    timestamps.push(now);
    rateLimitBuckets.set(key, timestamps);
    next();
  };
}

const authRateLimit = createRateLimiter(15, 60_000);
const contactRateLimit = createRateLimiter(10, 60_000);

interface AuthenticatedRequest extends Request {
  driverSession?: DriverTokenPayload;
}

function requireDriverAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: 'Authentication required. Please sign in to the Driver Portal.',
    });
    return;
  }

  const token = authHeader.slice(7).trim();
  const payload = verifyDriverToken(token);
  if (!payload) {
    res.status(401).json({
      success: false,
      message: 'Session is invalid or has expired. Please sign in again.',
    });
    return;
  }

  req.driverSession = payload;
  next();
}

function validateUpstreamUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1' ||
      hostname === '169.254.169.254' ||
      hostname.startsWith('10.') ||
      hostname.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function sanitizeBarcode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

function isValidBarcode(barcode: string): boolean {
  return /^[A-Z0-9_-]{4,40}$/.test(barcode);
}

function appendContactEnquiry(record: ContactEnquiryRecord): void {
  ensureDataDir();
  let existing: ContactEnquiryRecord[] = [];
  if (fs.existsSync(CONTACT_LOG_FILE)) {
    try {
      const raw = fs.readFileSync(CONTACT_LOG_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as ContactEnquiryRecord[];
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  const tempPath = resolveConfinedPath(DATA_DIR, `contact-enquiries.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tempPath, JSON.stringify(existing, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tempPath, CONTACT_LOG_FILE);
}

export function createApiApp(): Express {
  const app = express();
  app.set('trust proxy', 1);

  // Baseline security headers (iframe-compatible)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    const authStatus = getCredentialStatus();
    const skynetConfigured = Boolean(process.env.SKYNET_VERIFY_PAYMENT_URL?.trim());
    res.json({
      ok: true,
      driverAuthConfigured: authStatus.configured,
      paymentVerificationConfigured: skynetConfigured,
    });
  });

  // Check whether driver credentials have been configured in env or initial setup
  app.get('/api/auth/driver/status', (_req, res) => {
    res.json(getCredentialStatus());
  });

  // One-time initial credential setup when env credentials are unset
  app.post('/api/auth/driver/setup', authRateLimit, (req, res) => {
    const status = getCredentialStatus();
    if (status.configured) {
      res.status(409).json({
        success: false,
        message: 'Driver login credentials are already configured.',
      });
      return;
    }

    const body = req.body as { username?: unknown; password?: unknown } | undefined;
    const username = typeof body?.username === 'string' ? body.username.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (username.length < 3 || username.length > 80) {
      res.status(400).json({
        success: false,
        message: 'Driver username or email must be between 3 and 80 characters.',
      });
      return;
    }

    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        success: false,
        message: 'Password must be between 8 and 128 characters.',
      });
      return;
    }

    try {
      ensureDataDir();
      const salt = crypto.randomBytes(16).toString('hex');
      const passwordHash = hashPasswordScrypt(password, salt);
      const payload: StoredDriverCredential = {
        username,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
      };

      fs.writeFileSync(DRIVER_CREDENTIAL_FILE, JSON.stringify(payload, null, 2), {
        encoding: 'utf8',
        mode: 0o600,
        flag: 'wx',
      });

      const token = signDriverToken(username);
      res.status(201).json({
        success: true,
        token,
        driver: {
          id: 'driver-general',
          name: 'RABEE Driver',
          identifier: username,
        },
      });
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === 'EEXIST') {
        res.status(409).json({
          success: false,
          message: 'Driver login credentials have already been initialized.',
        });
        return;
      }
      res.status(500).json({
        success: false,
        message: 'Unable to save initial driver credentials.',
      });
    }
  });

  // Driver sign-in (admin-issued shared or configured credentials)
  app.post('/api/auth/driver/login', authRateLimit, (req, res) => {
    const status = getCredentialStatus();
    if (!status.configured) {
      res.status(503).json({
        success: false,
        code: 'CREDENTIALS_NOT_CONFIGURED',
        message:
          'Driver portal credentials have not been configured yet. Complete the initial setup or set DRIVER_PORTAL_USERNAME and DRIVER_PORTAL_PASSWORD.',
      });
      return;
    }

    const body = req.body as { identifier?: unknown; password?: unknown } | undefined;
    const identifier = typeof body?.identifier === 'string' ? body.identifier.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!identifier || !password) {
      res.status(400).json({
        success: false,
        message: 'Driver username/email and password are required.',
      });
      return;
    }

    let isValid = false;
    let canonicalUsername = identifier;

    const envCreds = getEnvDriverCredentials();
    if (envCreds) {
      const userMatches = safeTimingCompare(
        identifier.toLowerCase(),
        envCreds.username.toLowerCase()
      );
      const passMatches = safeTimingCompare(password, envCreds.password);
      isValid = userMatches && passMatches;
      canonicalUsername = envCreds.username;
    } else {
      const stored = readStoredDriverCredential();
      if (stored) {
        const userMatches = safeTimingCompare(
          identifier.toLowerCase(),
          stored.username.toLowerCase()
        );
        const computedHash = hashPasswordScrypt(password, stored.salt);
        const passMatches = safeTimingCompare(computedHash, stored.passwordHash);
        isValid = userMatches && passMatches;
        canonicalUsername = stored.username;
      }
    }

    if (!isValid) {
      res.status(401).json({
        success: false,
        message: 'Invalid driver username/email or password.',
      });
      return;
    }

    const token = signDriverToken(canonicalUsername);
    res.json({
      success: true,
      token,
      driver: {
        id: 'driver-general',
        name: 'RABEE Driver',
        identifier: canonicalUsername,
      },
    });
  });

  // Driver sign-out (revokes active Bearer token)
  app.post('/api/auth/driver/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7).trim();
      const payload = verifyDriverToken(token);
      if (payload) {
        revokedTokenIds.set(payload.jti, payload.exp);
      }
    }
    res.json({ success: true });
  });

  // Session validation check
  app.get('/api/auth/driver/session', requireDriverAuth, (req: AuthenticatedRequest, res) => {
    res.json({
      authenticated: true,
      driver: {
        id: 'driver-general',
        name: req.driverSession?.name || 'RABEE Driver',
        identifier: req.driverSession?.sub || 'driver',
      },
    });
  });

  // Protected Parcel Payment Verification endpoint — ready for SkyNet API integration
  app.post(
    '/api/parcels/verify-payment',
    requireDriverAuth,
    async (req: AuthenticatedRequest, res: Response) => {
      const body = req.body as { barcode?: unknown } | undefined;
      const rawBarcode = typeof body?.barcode === 'string' ? body.barcode : '';
      const barcode = sanitizeBarcode(rawBarcode);

      if (!isValidBarcode(barcode)) {
        res.status(400).json({
          success: false,
          barcode: rawBarcode.trim(),
          paymentStatus: 'UNABLE_TO_VERIFY',
          paymentDate: null,
          verifiedAt: null,
          message: 'Invalid barcode format. Please check the parcel label and try again.',
        });
        return;
      }

      const skynetRawUrl = process.env.SKYNET_VERIFY_PAYMENT_URL?.trim() || '';
      const skynetApiKey = process.env.SKYNET_API_KEY?.trim() || '';

      if (!skynetRawUrl) {
        res.status(503).json({
          success: false,
          barcode,
          paymentStatus: 'UNABLE_TO_VERIFY',
          paymentDate: null,
          verifiedAt: null,
          message:
            'Payment verification API integration is pending connection. Contact the RABEE office before proceeding with handover.',
        });
        return;
      }

      const upstreamUrl = validateUpstreamUrl(skynetRawUrl);
      if (!upstreamUrl) {
        res.status(500).json({
          success: false,
          barcode,
          paymentStatus: 'UNABLE_TO_VERIFY',
          paymentDate: null,
          verifiedAt: null,
          message:
            'Payment verification service configuration is invalid. Contact the RABEE office before proceeding.',
        });
        return;
      }

      const controller = new AbortController();
      const timeoutHandle = setTimeout(() => controller.abort(), 9000);

      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        };
        if (skynetApiKey) {
          headers.Authorization = `Bearer ${skynetApiKey}`;
        }

        const upstreamResponse = await fetch(upstreamUrl.toString(), {
          method: 'POST',
          headers,
          body: JSON.stringify({ barcode }),
          signal: controller.signal,
        });

        if (!upstreamResponse.ok) {
          res.status(502).json({
            success: false,
            barcode,
            paymentStatus: 'UNABLE_TO_VERIFY',
            paymentDate: null,
            verifiedAt: null,
            message:
              'Payment verification provider could not confirm this parcel. Contact the RABEE office before proceeding.',
          });
          return;
        }

        const data = (await upstreamResponse.json()) as {
          success?: boolean;
          barcode?: string;
          paymentStatus?: string;
          paymentDate?: string | null;
          verifiedAt?: string | null;
          message?: string;
        };

        const allowed = new Set(['PAID', 'UNPAID', 'UNABLE_TO_VERIFY']);
        const paymentStatus =
          typeof data?.paymentStatus === 'string' && allowed.has(data.paymentStatus)
            ? data.paymentStatus
            : 'UNABLE_TO_VERIFY';

        res.json({
          success: paymentStatus === 'PAID' || paymentStatus === 'UNPAID',
          barcode: typeof data?.barcode === 'string' && data.barcode ? data.barcode : barcode,
          paymentStatus,
          paymentDate: typeof data?.paymentDate === 'string' ? data.paymentDate : null,
          verifiedAt:
            typeof data?.verifiedAt === 'string'
              ? data.verifiedAt
              : paymentStatus !== 'UNABLE_TO_VERIFY'
                ? new Date().toISOString()
                : null,
          message: typeof data?.message === 'string' ? data.message : undefined,
        });
      } catch {
        res.status(504).json({
          success: false,
          barcode,
          paymentStatus: 'UNABLE_TO_VERIFY',
          paymentDate: null,
          verifiedAt: null,
          message:
            'Payment verification request timed out or could not reach the provider. Contact the RABEE office before proceeding.',
        });
      } finally {
        clearTimeout(timeoutHandle);
      }
    }
  );

  function escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHeaderBreaks(value: string): string {
    return value.replace(/[\r\n]+/g, ' ').trim();
  }

  // Public Contact & Careers Enquiry submission endpoint
  app.post('/api/contact', contactRateLimit, async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;

    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const company = typeof body?.company === 'string' ? body.company.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ success: false, message: 'Please provide a valid full name.' });
      return;
    }
    // These forms ask for a phone / WhatsApp number instead, so email may be left empty.
    const isCareerApplication = subject.startsWith('Career Application');
    const isPickupRequest = subject.startsWith('Pickup Request');
    const isBusinessRequest = subject.startsWith('Business Delivery Request');
    const emailOptional =
      (isCareerApplication || isPickupRequest || isBusinessRequest) && email === '';
    if (!emailOptional && (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
      return;
    }
    if (emailOptional && !phone) {
      res.status(400).json({ success: false, message: 'Please provide a phone number or email.' });
      return;
    }
    if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      res.status(400).json({ success: false, message: 'Please provide a valid phone number.' });
      return;
    }
    if (subject.length < 3 || subject.length > 160) {
      res.status(400).json({ success: false, message: 'Please provide a valid subject.' });
      return;
    }
    if (message.length < 15 || message.length > 3000) {
      res.status(400).json({
        success: false,
        message: 'Message must be between 15 and 3000 characters.',
      });
      return;
    }

    const referenceId = `ENQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    try {
      appendContactEnquiry({
        id: referenceId,
        fullName,
        company: company.slice(0, 120),
        email,
        phone,
        subject,
        message,
        submittedAt,
      });
    } catch {
      // Non-fatal on ephemeral serverless filesystems when email forwarding is active
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim() || '';
    const resendFrom =
      process.env.RESEND_FROM_EMAIL?.trim() || 'RABEE LTD <enquiries@rabeeltd.com>';
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'enquiries@rabeeltd.com';

    if (!resendApiKey) {
      if (process.env.VERCEL) {
        res.status(503).json({
          success: false,
          message:
            'Email delivery service is not configured yet. Please send directly via Email or WhatsApp below.',
        });
        return;
      }

      res.status(201).json({
        success: true,
        referenceId,
        message: `Thank you. Your ${isCareerApplication ? 'application' : 'enquiry'} (${referenceId}) has been recorded.`,
      });
      return;
    }

    const categoryLabel = isCareerApplication
      ? 'Career Application'
      : isPickupRequest
        ? 'Pickup Request'
        : isBusinessRequest
          ? 'Business Request'
          : 'Website Enquiry';
    const emailSubject = stripHeaderBreaks(`[RABEE ${categoryLabel}] ${subject} (${referenceId})`);
    const textBody = [
      `Reference: ${referenceId}`,
      `Type: ${categoryLabel}`,
      `Name: ${fullName}`,
      company ? `${isCareerApplication ? 'Region / Context' : 'Company'}: ${company}` : '',
      email ? `Email: ${email}` : '',
      phone ? `Phone: ${phone}` : '',
      `Subject: ${subject}`,
      `Submitted At: ${submittedAt}`,
      '',
      'Message:',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111315; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden;">
        <div style="background: #E30613; color: #FFFFFF; padding: 16px 20px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.9;">RABEE LTD · ${escapeHtml(categoryLabel)}</p>
          <h2 style="margin: 4px 0 0; font-size: 18px;">${escapeHtml(subject)}</h2>
        </div>
        <div style="padding: 20px; background: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #6b7280; width: 130px;">Reference</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(referenceId)}</td></tr>
            <tr><td style="padding: 6px 0; color: #6b7280;">Full Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(fullName)}</td></tr>
            ${company ? `<tr><td style="padding: 6px 0; color: #6b7280;">${isCareerApplication ? 'Location' : 'Company'}</td><td style="padding: 6px 0;">${escapeHtml(company)}</td></tr>` : ''}
            ${email ? `<tr><td style="padding: 6px 0; color: #6b7280;">Email</td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>` : ''}
            ${phone ? `<tr><td style="padding: 6px 0; color: #6b7280;">Phone</td><td style="padding: 6px 0;">${escapeHtml(phone)}</td></tr>` : ''}
            <tr><td style="padding: 6px 0; color: #6b7280;">Submitted</td><td style="padding: 6px 0;">${escapeHtml(submittedAt)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 14px; background: #F4F4F6; border-radius: 8px; white-space: pre-wrap; font-size: 14px; line-height: 1.5;">${escapeHtml(message)}</div>
        </div>
      </div>
    `.trim();

    const controller = new AbortController();
    const timeoutHandle = setTimeout(() => controller.abort(), 8000);

    try {
      const resendPayload: Record<string, unknown> = {
        from: resendFrom,
        to: [recipientEmail],
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      };
      if (email) {
        resendPayload.reply_to = stripHeaderBreaks(email);
      }

      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendPayload),
        signal: controller.signal,
      });

      if (!resendResponse.ok) {
        res.status(502).json({
          success: false,
          message:
            'Unable to deliver your message by email right now. You can send directly below via Email or WhatsApp.',
        });
        return;
      }

      res.status(201).json({
        success: true,
        referenceId,
        message: `Thank you. Your ${isCareerApplication ? 'application' : 'enquiry'} (${referenceId}) has been sent to the RABEE team.`,
      });
    } catch {
      res.status(502).json({
        success: false,
        message:
          'Email delivery timed out. Please try again or use the direct Email / WhatsApp buttons below.',
      });
    } finally {
      clearTimeout(timeoutHandle);
    }
  });

  // Unknown API route handler
  app.use('/api', (_req, res) => {
    res.status(404).json({ success: false, message: 'API endpoint not found.' });
  });

  return app;
}
