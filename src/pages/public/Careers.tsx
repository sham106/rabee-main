import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertCircle, ArrowDown, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { CAREER_OPENINGS, CareerOpening } from '../../data/siteContent';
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

const MAURITIUS_REGIONS = [
  'Port Louis & North-West',
  'Pamplemousses & Rivière du Rempart (North)',
  'Plaines Wilhems & Moka (Central)',
  'Flacq (East)',
  'Grand Port & Savanne (South)',
  'Black River (West)',
] as const;

export default function Careers() {
  useDocumentTitle(
    'Careers – Join RABEE Across Mauritius',
    'Explore open positions at RABEE LTD in Mauritius and apply directly via WhatsApp or online.'
  );

  const defaultRoleTitle = CAREER_OPENINGS[0]?.title || 'General Application';

  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<JobApplicationValues>({
    defaultValues: {
      position: defaultRoleTitle,
      fullName: '',
      phone: '',
      email: '',
      region: MAURITIUS_REGIONS[0],
      licenceType: 'Motorcycle Licence (Own Bike)',
      notes: '',
    },
  });

  const handleApplyOnlineClick = (job: CareerOpening) => {
    setValue('position', job.title);
    const target = document.getElementById('apply');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const onSubmit = async (values: JobApplicationValues) => {
    setSubmitState({ status: 'submitting' });

    const compiledMessage = [
      `Position: ${values.position}`,
      `Region: ${values.region}`,
      `Licence / Vehicle: ${values.licenceType}`,
      `Notes: ${values.notes.trim()}`,
    ].join('\n');

    try {
      const response = await api.post<{ message?: string }>('/api/contact', {
        fullName: values.fullName,
        company: `Applicant · ${values.region}`,
        email: values.email,
        phone: values.phone,
        subject: `Career Application: ${values.position}`,
        message: compiledMessage,
      });

      setSubmitState({
        status: 'success',
        message:
          response.data?.message ||
          'Thank you. Your application has been received by the RABEE recruitment team.',
      });
      reset({
        position: values.position,
        fullName: '',
        phone: '',
        email: '',
        region: MAURITIUS_REGIONS[0],
        licenceType: 'Motorcycle Licence (Own Bike)',
        notes: '',
      });
    } catch (error) {
      const normalized = normalizeApiError(error);
      setSubmitState({
        status: 'error',
        message: normalized.message,
      });
    }
  };

  return (
    <div>
      {/* Compact Header */}
      <section className="border-b border-[#111315]/10 bg-[#F4F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-1.5">
                Careers at RABEE
              </p>
              <h1 className="text-[clamp(1.75rem,4.2vw,2.65rem)] font-bold tracking-tight text-[#111315] leading-[1.1]">
                Open Positions
              </h1>
            </div>
            <p className="text-xs font-mono font-semibold text-[#181B1E]/75 tabular-nums">
              {CAREER_OPENINGS.length}{' '}
              {CAREER_OPENINGS.length === 1 ? 'active role' : 'active roles'} · Mauritius
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Job Listings (driven by CAREER_OPENINGS in siteContent.ts) */}
      <section className="py-8 sm:py-12 lg:py-14 bg-[#F4F4F6] border-b border-[#111315]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {CAREER_OPENINGS.map((job) => {
            const hasPoster = Boolean(job.posterImage);
            return (
              <article
                key={job.id}
                id={job.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-8 scroll-mt-20"
              >
                {hasPoster && job.posterImage && (
                  <div className="lg:col-span-5">
                    <div className="rounded-xl overflow-hidden border border-[#111315]/12 bg-[#FFFFFF]">
                      <SafeImage
                        src={job.posterImage}
                        alt={job.posterAlt || job.headline}
                        className="w-full h-auto object-contain"
                        priority
                      />
                    </div>
                  </div>
                )}

                <div
                  className={`${
                    hasPoster ? 'lg:col-span-7' : 'lg:col-span-12'
                  } flex flex-col justify-between space-y-6`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#C10510] mb-2">
                      <span>{job.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#181B1E]/75">{job.location}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-[#111315] tracking-tight text-balance">
                      {job.headline}
                    </h2>

                    <p className="mt-3 text-sm sm:text-base text-[#181B1E]/85 leading-relaxed max-w-[65ch]">
                      {job.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#111315]/12">
                    <div>
                      <h3 className="text-sm font-bold text-[#111315] mb-3">
                        Key Responsibilities
                      </h3>
                      <ul className="space-y-2 text-sm text-[#181B1E]/85">
                        {job.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="text-[#C10510] font-mono shrink-0"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#111315] mb-3">
                        What We Look For
                      </h3>
                      <ul className="space-y-2 text-sm text-[#181B1E]/85">
                        {job.requirements.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="text-[#C10510] font-mono shrink-0"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Direct Application Actions */}
                  <div className="pt-5 border-t border-[#111315]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <a
                      href={job.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">
                        Apply on WhatsApp · {job.whatsappDisplay}
                      </span>
                    </a>

                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                      <a
                        href={`tel:+230${job.whatsappDisplay.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#111315] hover:text-[#C10510] transition-colors tabular-nums whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#C10510]" aria-hidden="true" />
                        <span>Call {job.whatsappDisplay}</span>
                      </a>
                      <span className="text-[#111315]/25" aria-hidden="true">
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={() => handleApplyOnlineClick(job)}
                        className="inline-flex items-center gap-1 font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Apply online</span>
                        <ArrowDown className="w-3.5 h-3.5 text-[#C10510]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Online Application Form */}
      <section id="apply" className="py-10 sm:py-16 lg:py-20 bg-[#FFFFFF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <SectionHeader
              kicker="Quick Online Application"
              title="Submit your application online."
              description="Prefer applying directly on the website? Select your role and share your contact details below."
            />
            <div className="pt-4 border-t border-[#111315]/12 text-sm text-[#181B1E]/80 space-y-1.5">
              <p className="font-semibold text-[#111315]">Direct WhatsApp Recruitment Line</p>
              <p className="tabular-nums font-mono text-[#C10510] font-semibold">
                +230 5253 2191
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-[#111315] mb-1">
                Job Application
              </h2>
              <p className="text-sm text-[#181B1E]/75 mb-6">
                Fields marked with <span className="text-[#C10510]">*</span> are required.
              </p>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-md border flex items-start gap-3 text-sm bg-[#ECFDF5] border-[#BBF7D0] text-[#166534]"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{submitState.message}</p>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-md border bg-[#FEF2F2] border-[#FECACA] text-[#991B1B] flex items-start gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{submitState.message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="career-position"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                  >
                    Position <span className="text-[#C10510]">*</span>
                  </label>
                  <select
                    id="career-position"
                    {...register('position', { required: true })}
                    className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                  >
                    {CAREER_OPENINGS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title} — {job.headline}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="career-fullName"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Full Name <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="career-fullName"
                      type="text"
                      autoComplete="name"
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      {...register('fullName', {
                        required: 'Please enter your full name.',
                        minLength: {
                          value: 2,
                          message: 'Name must be at least 2 characters.',
                        },
                      })}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-phone"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Phone / WhatsApp <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      {...register('phone', {
                        required: 'Please enter your phone or WhatsApp number.',
                        pattern: {
                          value: /^[0-9+\-\s()]{7,20}$/,
                          message: 'Please enter a valid Mauritian phone number.',
                        },
                      })}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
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
                    <label
                      htmlFor="career-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Email Address <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      {...register('email', {
                        required: 'Please enter your email address.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address.',
                        },
                      })}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                      placeholder="name@example.com"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-region"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Preferred Region <span className="text-[#C10510]">*</span>
                    </label>
                    <select
                      id="career-region"
                      {...register('region', { required: true })}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                    >
                      {MAURITIUS_REGIONS.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-licence"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                  >
                    Licence / Vehicle <span className="text-[#C10510]">*</span>
                  </label>
                  <select
                    id="career-licence"
                    {...register('licenceType', { required: true })}
                    className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                  >
                    <option value="Motorcycle Licence (Own Bike)">
                      Motorcycle Licence (Own Motorcycle)
                    </option>
                    <option value="Motorcycle Licence (Seeking Company Vehicle)">
                      Motorcycle Licence (Seeking Company Vehicle)
                    </option>
                    <option value="Private Car / Light Van Licence">
                      Private Car / Light Van Licence
                    </option>
                    <option value="Not Applicable (Non-Driving Role)">
                      Not Applicable (Non-Driving Role)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="career-notes"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                  >
                    Experience &amp; Availability <span className="text-[#C10510]">*</span>
                  </label>
                  <textarea
                    id="career-notes"
                    rows={4}
                    aria-invalid={errors.notes ? 'true' : 'false'}
                    {...register('notes', {
                      required: 'Please briefly describe your relevant experience.',
                      minLength: {
                        value: 10,
                        message: 'Please provide at least 10 characters.',
                      },
                    })}
                    className="w-full px-3.5 py-3 text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                    placeholder="Share your relevant experience, areas you know well, and when you can start..."
                  />
                  {errors.notes && (
                    <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                      {errors.notes.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#111315] hover:bg-[#090A0B] disabled:opacity-60 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
                  >
                    {submitState.status === 'submitting'
                      ? 'Submitting Application...'
                      : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
