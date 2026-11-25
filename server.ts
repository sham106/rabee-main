import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Session signing key from env, with secure random ephemeral fallback in memory
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12-hour driver shift session

// Confined server-side storage directory inside workspace
const DATA_DIR = path.resolve(__dirname, '.data');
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
    // Perform dummy comparison to keep timing consistent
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

// Signed Bearer token helpers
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

// Simple sliding-window in-memory rate limiter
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

// Auth middleware for protected driver endpoints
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

// Validate upstream SkyNet URL against unsafe local/private targets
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

async function startServer(): Promise<void> {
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

      // Atomic exclusive create so concurrent setup requests cannot overwrite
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
        // SkyNet payment verification API is intentionally awaiting integration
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

  // Public Contact Enquiry submission endpoint
  app.post('/api/contact', contactRateLimit, (req, res) => {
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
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

    try {
      appendContactEnquiry({
        id: referenceId,
        fullName,
        company: company.slice(0, 120),
        email,
        phone,
        subject,
        message,
        submittedAt: new Date().toISOString(),
      });

      res.status(201).json({
        success: true,
        referenceId,
        message: `Thank you. Your enquiry (${referenceId}) has been received by the RABEE team.`,
      });
    } catch {
      res.status(500).json({
        success: false,
        message: 'Unable to record your enquiry at this time. Please try again later.',
      });
    }
  });

  // Unknown API route handler
  app.use('/api', (_req, res) => {
    res.status(404).json({ success: false, message: 'API endpoint not found.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RABEE server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start RABEE server:', err);
  process.exit(1);
});
