import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Image as ImageIcon,
  Mail,
  MapPinned,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { SafeImage } from '../../components/common/SafeImage';
import { HillsBackdrop } from '../../components/home/HillsBackdrop';
import {
  CAREERS_CONTACT,
  CAREER_HIGHLIGHTS,
  CAREER_OPENINGS,
  CONTACT_DETAILS,
  CareerOpening,
  MAURITIUS_REGIONS,
  SITE_IMAGES,
} from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { api, normalizeApiError } from '../../services/api';

interface JobApplicationValues {
  position: string;
  fullName: string;
  phone: string;
  email: string;
  region: string;
  licenceType: string;
  notes: string;
}

const GENERAL_APPLICATION = 'General Application';
const CAR_LICENCE = 'Private Car / Light Van Licence';

const HIGHLIGHT_ICONS = {
  coverage: MapPinned,
  reliable: Clock,
  secure: ShieldCheck,
  team: Users,
} as const;

const inputClass =
  'w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15';
const labelClass = 'block text-xs font-semibold text-[#111315] mb-1.5';

const HERO_BACKGROUND: React.CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 60% 55% at 78% 30%, rgba(227,6,19,0.07), transparent 70%), linear-gradient(180deg, #FFFFFF 0%, #FFF8F6 60%, #FFEFEC 100%)',
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** `formOnly` is the /careers/apply page: just the application form, for links shared on social media. */
export default function Careers({ formOnly = false }: { formOnly?: boolean }) {
  useDocumentTitle(
    formOnly ? 'Apply to Drive with RABEE' : 'Careers – Join RABEE Across Mauritius',
    'Explore open positions at RABEE LTD in Mauritius and apply directly via WhatsApp or online.'
  );

  const primaryJob: CareerOpening | undefined = CAREER_OPENINGS[0];
  const whatsappHref = primaryJob?.whatsappHref ?? CAREERS_CONTACT.whatsappHref;

  const [openJobId, setOpenJobId] = useState<string | null>(primaryJob?.id ?? null);
  const [posterOpen, setPosterOpen] = useState<CareerOpening | null>(null);
  const [shareNote, setShareNote] = useState('');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'direct' | 'error';
    message?: string;
    mailtoHref?: string;
    whatsappHref?: string;
  }>({ status: 'idle' });

  const heroRef = useRef<HTMLElement>(null);
  const applyRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<JobApplicationValues>({
    defaultValues: {
      position: primaryJob?.title ?? GENERAL_APPLICATION,
      fullName: '',
      phone: '',
      email: '',
      region: MAURITIUS_REGIONS[0],
      licenceType: CAR_LICENCE,
      notes: '',
    },
  });

  // Sticky mobile apply bar: only while neither the hero buttons nor the form are on screen.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const visible = { hero: true, apply: false };
    const update = () => setShowStickyBar(!visible.hero && !visible.apply);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heroRef.current) visible.hero = entry.isIntersecting;
        if (entry.target === applyRef.current) visible.apply = entry.isIntersecting;
      }
      update();
    });
    if (heroRef.current) observer.observe(heroRef.current);
    if (applyRef.current) observer.observe(applyRef.current);
    return () => observer.disconnect();
  }, []);

  // Poster lightbox uses the native <dialog> for focus trapping and Esc handling.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (posterOpen && !dialog.open) dialog.showModal();
    if (!posterOpen && dialog.open) dialog.close();
  }, [posterOpen]);

  const scrollToId = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  const handleApplyOnline = (job?: CareerOpening) => {
    setValue('position', job?.title ?? GENERAL_APPLICATION);
    scrollToId('apply');
  };

  const handleShare = async (job: CareerOpening) => {
    const url = `${window.location.origin}/careers#${job.id}`;
    const text = `${job.headline} – RABEE LTD is hiring. Apply on WhatsApp ${job.whatsappDisplay}.`;
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title: job.headline, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setShareNote('Link copied. Paste it into WhatsApp or Facebook.');
    } catch {
      // The person closed the share sheet, or clipboard access was refused: nothing to report.
    }
  };

  const onSubmit = async (values: JobApplicationValues) => {
    setSubmitState({ status: 'submitting' });

    const compiledMessage = [
      `Position: ${values.position}`,
      `Name: ${values.fullName}`,
      `Region: ${values.region}`,
      `Licence / Vehicle: ${values.licenceType}`,
      `Phone / WhatsApp: ${values.phone}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : '',
      values.notes.trim() ? `Notes: ${values.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const directLinks = {
      whatsappHref: `https://wa.me/23052532191?text=${encodeURIComponent(
        `Hello RABEE, here is my job application:\n${compiledMessage}`
      )}`,
      mailtoHref: `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(
        `Career Application: ${values.position} – ${values.fullName}`
      )}&body=${encodeURIComponent(compiledMessage)}`,
    };

    try {
      const response = await api.post<{ success?: boolean; message?: string }>('/api/contact', {
        fullName: values.fullName,
        company: `Applicant · ${values.region}`,
        email: values.email.trim(),
        phone: values.phone,
        subject: `Career Application: ${values.position}`,
        message: compiledMessage,
      });

      if (response.data && typeof response.data === 'object' && response.data.success) {
        setSubmitState({
          status: 'success',
          message:
            response.data.message ||
            'Thank you. Your application has been received by the RABEE recruitment team.',
        });
        reset({
          position: values.position,
          fullName: '',
          phone: '',
          email: '',
          region: MAURITIUS_REGIONS[0],
          licenceType: CAR_LICENCE,
          notes: '',
        });
        return;
      }

      setSubmitState({
        status: 'direct',
        message: 'Tap below to send your prepared application directly to the RABEE recruitment team:',
        ...directLinks,
      });
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.status === 400) {
        setSubmitState({ status: 'error', message: normalized.message });
        return;
      }
      setSubmitState({
        status: 'direct',
        message: 'Tap below to send your prepared application directly to the RABEE recruitment team:',
        ...directLinks,
      });
    }
  };

  return (
    <div>
      {!formOnly && (
        <>
          {/* Hero */}
          <section
            ref={heroRef}
            className="relative isolate overflow-hidden"
            style={HERO_BACKGROUND}
            aria-labelledby="careers-title"
          >
            <HillsBackdrop className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[clamp(110px,18vw,230px)]" />

            {/* Van, parked on the hills (tablet and up) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-1 z-[5] hidden md:block w-[clamp(180px,22vw,300px)] aspect-[536/580] overflow-hidden mix-blend-multiply"
            >
              <SafeImage
                src={SITE_IMAGES.heroStudioVan}
                alt=""
                className="absolute max-w-none w-[167.2%] left-[-67.2%] top-[-74.1%] select-none"
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-32 sm:pt-12 sm:pb-36 md:pb-40 lg:pt-16 lg:pb-44">
              <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#9A040C] bg-[#FFF1F2] border border-[#E30613]/20 rounded-full pl-2.5 pr-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" aria-hidden="true" />
                Careers at RABEE
              </p>
              <h1
                id="careers-title"
                className="mt-4 max-w-[18ch] text-[clamp(2.1rem,6vw,3.5rem)] leading-[1.05] tracking-[-0.03em] font-bold text-[#111315] text-balance"
              >
                Drive with the team that <span className="text-[#E30613]">delivers Mauritius.</span>
              </h1>
              <p className="mt-4 max-w-[52ch] text-[15px] sm:text-base text-[#181B1E]/80 leading-relaxed">
                We are hiring freelance delivery drivers for routes across the island. The
                quickest way to apply is a message on WhatsApp.
              </p>

              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] text-sm font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-xl shadow-[0_12px_24px_-10px_rgba(227,6,19,0.7)] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Apply on WhatsApp · {CAREERS_CONTACT.whatsappDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToId('roles')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[50px] text-sm font-semibold text-[#111315] bg-white border border-[#111315]/20 hover:border-[#111315]/45 rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
                >
                  <span>
                    See {CAREER_OPENINGS.length === 1 ? 'the open role' : 'open roles'}
                  </span>
                  <ArrowDown className="w-4 h-4 shrink-0 text-[#E30613]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* Open roles */}
          <section
            id="roles"
            className="bg-[#F4F4F6] py-10 sm:py-14 lg:py-16 scroll-mt-16"
            aria-labelledby="roles-title"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between gap-4 mb-5 sm:mb-7">
                <h2
                  id="roles-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
                >
                  Open positions
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#181B1E]/75 tabular-nums">
                  {CAREER_OPENINGS.length} {CAREER_OPENINGS.length === 1 ? 'role' : 'roles'} · Mauritius
                </p>
              </div>

              <div className="space-y-4">
                {CAREER_OPENINGS.map((job) => {
                  const isOpen = openJobId === job.id;
                  return (
                    <article
                      key={job.id}
                      id={job.id}
                      className="bg-white border border-[#111315]/12 rounded-2xl scroll-mt-20"
                    >
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${job.id}-details`}
                          onClick={() => setOpenJobId(isOpen ? null : job.id)}
                          className="w-full text-left p-5 sm:p-7 flex items-start justify-between gap-4 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
                        >
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-[#C10510] mb-1.5">
                              {job.department} · {job.employmentType} · {job.location}
                            </span>
                            <span className="block text-xl sm:text-2xl font-bold tracking-tight text-[#111315] text-balance">
                              {job.headline}
                            </span>
                            <span className="mt-3 flex flex-wrap gap-2">
                              {[...(job.pay ? [job.pay] : []), ...job.facts].map((fact) => (
                                <span
                                  key={fact}
                                  className="inline-flex items-center px-2.5 py-1 text-xs font-medium text-[#181B1E] bg-[#F4F4F6] border border-[#111315]/10 rounded-full"
                                >
                                  {fact}
                                </span>
                              ))}
                            </span>
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 mt-1 shrink-0 text-[#111315]/70 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      {isOpen && (
                        <div
                          id={`${job.id}-details`}
                          className="px-5 pb-5 sm:px-7 sm:pb-7 space-y-6"
                        >
                          <p className="text-sm sm:text-base text-[#181B1E]/85 leading-relaxed max-w-[68ch]">
                            {job.summary}
                          </p>

                          {/* Apply actions come before the long lists */}
                          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                            <a
                              href={job.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                            >
                              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span className="tabular-nums">
                                Apply on WhatsApp · {job.whatsappDisplay}
                              </span>
                            </a>
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                              <a
                                href={`tel:+230${job.whatsappDisplay.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#111315] hover:text-[#C10510] transition-colors tabular-nums whitespace-nowrap"
                              >
                                <Phone className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                                <span>Call {job.whatsappDisplay}</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleApplyOnline(job)}
                                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap cursor-pointer"
                              >
                                <span>Apply online</span>
                                <ArrowDown className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#111315]/12">
                            <div>
                              <h4 className="text-sm font-bold text-[#111315] mb-3">
                                Key responsibilities
                              </h4>
                              <ul className="space-y-2.5 text-sm text-[#181B1E]/85">
                                {job.responsibilities.map((item) => (
                                  <li key={item} className="flex items-start gap-2.5">
                                    <span className="text-[#C10510] shrink-0" aria-hidden="true">
                                      —
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-[#111315] mb-3">What we look for</h4>
                              <ul className="space-y-2.5 text-sm text-[#181B1E]/85">
                                {job.requirements.map((item) => (
                                  <li key={item} className="flex items-start gap-2.5">
                                    <span className="text-[#C10510] shrink-0" aria-hidden="true">
                                      —
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Poster: kept as a share asset, not the page's main content */}
                          {job.posterImage && (
                            <div className="pt-6 border-t border-[#111315]/12 flex flex-col sm:flex-row sm:items-center gap-4">
                              <button
                                type="button"
                                onClick={() => setPosterOpen(job)}
                                aria-label={`View the ${job.title} poster full size`}
                                className="shrink-0 self-start w-16 rounded-lg overflow-hidden border border-[#111315]/15 bg-white cursor-pointer hover:border-[#111315]/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
                              >
                                <SafeImage
                                  src={job.posterImage}
                                  alt=""
                                  className="w-full h-auto"
                                />
                              </button>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-[#111315]">Know someone who would be a good fit?</p>
                                <p className="text-sm text-[#181B1E]/75">
                                  Share this job on WhatsApp or Facebook.
                                </p>
                                <p
                                  role="status"
                                  className="text-xs font-semibold text-[#166534] min-h-[1rem] mt-1"
                                >
                                  {shareNote}
                                </p>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                                <button
                                  type="button"
                                  onClick={() => handleShare(job)}
                                  className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  <Share2 className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                                  <span>Share</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPosterOpen(job)}
                                  className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  <ImageIcon className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                                  <span>View poster</span>
                                </button>
                                <a
                                  href={job.posterDownload ?? job.posterImage}
                                  download
                                  className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap"
                                >
                                  <Download className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                                  <span>Download</span>
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <p className="mt-5 text-sm text-[#181B1E]/80">
                Do not see your role?{' '}
                <button
                  type="button"
                  onClick={() => handleApplyOnline()}
                  className="font-semibold text-[#C10510] underline underline-offset-4 decoration-[#E30613]/40 hover:decoration-[#E30613] cursor-pointer"
                >
                  Send a general application
                </button>
                .
              </p>
            </div>
          </section>

          {/* Life at RABEE */}
          <section className="bg-white py-10 sm:py-14 lg:py-16" aria-labelledby="life-title">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2">Life at RABEE</p>
              <h2
                id="life-title"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111315] max-w-[28ch] text-balance"
              >
                Join a team that delivers, every day.
              </h2>
              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {CAREER_HIGHLIGHTS.map((item) => {
                  const Icon = HIGHLIGHT_ICONS[item.id];
                  return (
                    <li
                      key={item.id}
                      className="rounded-2xl border border-[#111315]/12 bg-[#FFF8F6] p-5"
                    >
                      <span
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#E30613] border border-[#E30613]/15"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="mt-3 text-base font-bold text-[#111315]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#181B1E]/80 leading-snug">{item.detail}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* Online application */}
      <section
        ref={applyRef}
        id="apply"
        className="bg-[#F4F4F6] py-10 sm:py-14 lg:py-16 scroll-mt-16"
        aria-labelledby="apply-title"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2">
              Apply online
            </p>
            {formOnly ? (
              <>
                <h1
                  id="apply-title"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111315] text-balance"
                >
                  Drive with <span className="text-[#E30613]">RABEE.</span>
                </h1>
                <p className="mt-3 text-base text-[#181B1E]/80 leading-relaxed">
                  Fill in the form and the recruitment team will get back to you.{' '}
                  <Link
                    to="/careers"
                    className="font-semibold text-[#C10510] hover:text-[#9A040C] underline underline-offset-2"
                  >
                    See the job details
                  </Link>
                </p>
              </>
            ) : (
              <>
                <h2
                  id="apply-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111315] text-balance"
                >
                  Prefer a form? It takes a minute.
                </h2>
                <p className="mt-3 text-base text-[#181B1E]/80 leading-relaxed">
                  Choose your role and leave your number. The recruitment team will get back to you.
                </p>
              </>
            )}
            <div
              className={`mt-5 pt-5 border-t border-[#111315]/12 text-sm text-[#181B1E]/80 space-y-3 ${
                formOnly ? 'hidden lg:block' : ''
              }`}
            >
              <p className="font-semibold text-[#111315]">Faster: message us directly</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] font-semibold text-[#C10510] hover:text-[#9A040C] tabular-nums"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp +230 {CAREERS_CONTACT.whatsappDisplay}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#111315]/12 rounded-2xl p-5 sm:p-8">
              <h3 className="text-xl font-semibold text-[#111315] mb-1">Job application</h3>
              <p className="text-sm text-[#181B1E]/75 mb-6">
                Fields marked with <span className="text-[#C10510]">*</span> are required.
              </p>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-lg border flex items-start gap-3 text-sm bg-[#ECFDF5] border-[#BBF7D0] text-[#166534]"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{submitState.message}</p>
                </div>
              )}

              {submitState.status === 'direct' && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl border border-[#111315]/15 bg-[#F4F4F6] text-[#111315] space-y-3 text-sm"
                >
                  <p className="font-semibold text-[#111315]">{submitState.message}</p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    {submitState.whatsappHref && (
                      <a
                        href={submitState.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send via WhatsApp ({CAREERS_CONTACT.whatsappDisplay})</span>
                      </a>
                    )}
                    {submitState.mailtoHref && (
                      <a
                        href={submitState.mailtoHref}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] font-semibold text-[#111315] bg-white border border-[#111315]/20 hover:border-[#111315]/45 rounded-lg transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#E30613] shrink-0" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-lg border bg-[#FEF2F2] border-[#FECACA] text-[#991B1B] flex items-start gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{submitState.message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <label htmlFor="career-position" className={labelClass}>
                    Position <span className="text-[#C10510]">*</span>
                  </label>
                  <select
                    id="career-position"
                    {...register('position', { required: true })}
                    className={inputClass}
                  >
                    {CAREER_OPENINGS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                    <option value={GENERAL_APPLICATION}>{GENERAL_APPLICATION}</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="career-fullName" className={labelClass}>
                      Full name <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="career-fullName"
                      type="text"
                      autoComplete="name"
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      {...register('fullName', {
                        required: 'Please enter your full name.',
                        minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                      })}
                      className={inputClass}
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="career-phone" className={labelClass}>
                      Phone / WhatsApp <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      {...register('phone', {
                        required: 'Please enter your phone or WhatsApp number.',
                        pattern: {
                          value: /^[0-9+\-\s()]{7,20}$/,
                          message: 'Please enter a valid Mauritian phone number.',
                        },
                      })}
                      className={inputClass}
                      placeholder="+230 5..."
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="career-region" className={labelClass}>
                      Preferred region <span className="text-[#C10510]">*</span>
                    </label>
                    <select
                      id="career-region"
                      {...register('region', { required: true })}
                      className={inputClass}
                    >
                      {MAURITIUS_REGIONS.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="career-licence" className={labelClass}>
                      Licence / vehicle <span className="text-[#C10510]">*</span>
                    </label>
                    <select
                      id="career-licence"
                      {...register('licenceType', { required: true })}
                      className={inputClass}
                    >
                      <option value="Motorcycle Licence (Own Bike)">
                        Motorcycle licence (own motorcycle)
                      </option>
                      <option value="Motorcycle Licence (Seeking Company Vehicle)">
                        Motorcycle licence (need company vehicle)
                      </option>
                      <option value={CAR_LICENCE}>
                        Private car / light van licence
                      </option>
                      <option value="Not Applicable (Non-Driving Role)">
                        Not applicable (non-driving role)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="career-email" className={labelClass}>
                    Email <span className="font-normal text-[#181B1E]/60">(optional)</span>
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    {...register('email', {
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address, or leave it empty.',
                      },
                    })}
                    className={inputClass}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="career-notes" className={labelClass}>
                    Experience &amp; availability{' '}
                    <span className="font-normal text-[#181B1E]/60">(optional)</span>
                  </label>
                  <textarea
                    id="career-notes"
                    rows={3}
                    {...register('notes')}
                    className={inputClass}
                    placeholder="Areas you know well, past delivery experience, when you can start..."
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[50px] text-sm font-semibold text-white bg-[#E30613] hover:bg-[#C10510] disabled:opacity-60 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                  >
                    {submitState.status === 'submitting' ? 'Submitting…' : 'Submit application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer so the sticky bar never covers the footer on phones */}
      <div className="h-20 md:hidden bg-[#F4F4F6]" aria-hidden="true" />

      {/* Sticky WhatsApp bar (phones) */}
      {showStickyBar && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-[#111315]/12 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm font-semibold text-white bg-[#E30613] active:bg-[#C10510] rounded-xl"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Apply on WhatsApp · {CAREERS_CONTACT.whatsappDisplay}</span>
          </a>
        </div>
      )}

      {/* Poster lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setPosterOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setPosterOpen(null);
        }}
        aria-label={posterOpen ? `${posterOpen.title} poster` : 'Job poster'}
        className="m-auto max-w-[min(94vw,520px)] max-h-[94vh] w-full p-0 bg-transparent backdrop:bg-black/70 overflow-visible"
      >
        {posterOpen?.posterImage && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setPosterOpen(null)}
              aria-label="Close poster"
              className="absolute -top-3 -right-3 z-10 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white text-[#111315] shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <SafeImage
              src={posterOpen.posterImage}
              alt={posterOpen.posterAlt ?? posterOpen.headline}
              className="w-full h-auto max-h-[94vh] object-contain rounded-xl bg-white"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
