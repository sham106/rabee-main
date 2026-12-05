import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, AlertCircle } from 'lucide-react';
import { CONTACT_DETAILS } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { api, normalizeApiError } from '../../services/api';

interface ContactFormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  useDocumentTitle(
    'Contact Us – RABEE Delivery & Logistics',
    'Get in touch with the RABEE delivery and logistics team in Mauritius for business enquiries and service requests.'
  );

  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'direct' | 'error';
    message?: string;
    mailtoHref?: string;
    whatsappHref?: string;
  }>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      fullName: '',
      company: '',
      email: '',
      phone: '',
      subject: initialSubject,
      message: '',
    },
  });

  useEffect(() => {
    if (initialSubject) {
      setValue('subject', initialSubject);
    }
  }, [initialSubject, setValue]);

  const buildDirectLinks = (values: ContactFormValues) => {
    const bodyLines = [
      `Name: ${values.fullName}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : '',
      `Email: ${values.email}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : '',
      '',
      values.message,
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
      .join('\n');

    const mailtoHref = `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(bodyLines)}`;
    const whatsappHref = `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
      `Hello RABEE,\nSubject: ${values.subject}\n${bodyLines}`
    )}`;
    return { mailtoHref, whatsappHref };
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: 'submitting' });

    try {
      const response = await api.post<{ success?: boolean; message?: string }>('/api/contact', values);
      if (response.data && typeof response.data === 'object' && response.data.success) {
        setSubmitState({
          status: 'success',
          message:
            response.data.message ||
            'Thank you. Your enquiry has been received by the RABEE team.',
        });
        reset({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
        return;
      }
      // Static host returned HTML or unexpected payload: fall back to direct Email/WhatsApp
      const links = buildDirectLinks(values);
      setSubmitState({
        status: 'direct',
        message: 'Choose how you would like to send your prepared enquiry directly to RABEE:',
        ...links,
      });
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.status === 400) {
        setSubmitState({
          status: 'error',
          message: normalized.message,
        });
        return;
      }
      // Backend endpoint not active on static hosting (e.g. 404 or network): pre-fill direct send options
      const links = buildDirectLinks(values);
      setSubmitState({
        status: 'direct',
        message: 'Choose how you would like to send your prepared enquiry directly to RABEE:',
        ...links,
      });
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#111315]/10 bg-[#F4F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2.5">
              Contact RABEE
            </p>
            <h1 className="text-[clamp(1.85rem,5vw,3rem)] font-bold tracking-tight text-[#111315] leading-[1.1] text-balance">
              Arrange a pickup or speak directly with our team.
            </h1>
            <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-lg text-[#181B1E]/80 leading-relaxed max-w-[60ch]">
              Reach out for express parcel delivery, scheduled business runs, or door-to-door
              distribution across Mauritius.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-16 lg:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Information (Second on mobile so form is reachable immediately) */}
          <aside className="order-2 lg:order-1 lg:col-span-5 space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#111315] mb-2.5 sm:mb-3">
                Office &amp; Direct Channels
              </h2>
              <p className="text-sm text-[#181B1E]/75 leading-relaxed">
                {CONTACT_DETAILS.notice}
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6 pt-2 border-t border-[#111315]/10">
              <div className="flex items-start gap-3.5 pt-3 sm:pt-4">
                <MapPin className="w-5 h-5 text-[#C10510] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111315]">
                    {CONTACT_DETAILS.officeLabel}
                  </h3>
                  <p className="mt-1 text-sm text-[#181B1E]/80">
                    {CONTACT_DETAILS.addressLines[0]}
                    <br />
                    {CONTACT_DETAILS.addressLines[1]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#C10510] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111315]">Telephone</h3>
                  <p className="mt-1 text-sm text-[#181B1E]/80 tabular-nums">
                    <a
                      href={CONTACT_DETAILS.telHref}
                      className="font-medium text-[#111315] hover:text-[#C10510] underline underline-offset-4 decoration-[#111315]/25 hover:decoration-[#C10510] transition-colors"
                    >
                      {CONTACT_DETAILS.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#C10510] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111315]">Email</h3>
                  <p className="mt-1 text-sm text-[#181B1E]/80 break-all">
                    <a
                      href={CONTACT_DETAILS.emailHref}
                      className="font-medium text-[#111315] hover:text-[#C10510] underline underline-offset-4 decoration-[#111315]/25 hover:decoration-[#C10510] transition-colors"
                    >
                      {CONTACT_DETAILS.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#C10510] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111315]">Office Hours</h3>
                  <p className="mt-1 text-sm text-[#181B1E]/80 tabular-nums">
                    {CONTACT_DETAILS.hoursDisplay}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact Enquiry Form (First on mobile for immediate access) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-[#111315] mb-1">
                Send an Enquiry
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

              {submitState.status === 'direct' && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl border border-[#111315]/15 bg-[#F4F4F6] text-[#111315] space-y-3 text-sm"
                >
                  <p className="font-semibold text-[#111315]">{submitState.message}</p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    {submitState.mailtoHref && (
                      <a
                        href={submitState.mailtoHref}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-lg transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send via Email ({CONTACT_DETAILS.email})</span>
                      </a>
                    )}
                    {submitState.whatsappHref && (
                      <a
                        href={submitState.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] font-semibold text-[#111315] bg-white border border-[#111315]/20 hover:border-[#111315]/45 rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#E30613] shrink-0" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                  </div>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Full Name <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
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
                      placeholder="Your name"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Company / Organisation
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      {...register('company')}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Email Address <span className="text-[#C10510]">*</span>
                    </label>
                    <input
                      id="contact-email"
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
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      {...register('phone', {
                        pattern: {
                          value: /^[0-9+\-\s()]{7,20}$/,
                          message: 'Please enter a valid phone number.',
                        },
                      })}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                      placeholder="+230 ..."
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                  >
                    Subject <span className="text-[#C10510]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    {...register('subject', {
                      required: 'Please provide a subject for your enquiry.',
                      minLength: {
                        value: 3,
                        message: 'Subject must be at least 3 characters.',
                      },
                    })}
                    className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                    placeholder="e.g., Commercial Parcel Delivery Enquiry"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                  >
                    Message <span className="text-[#C10510]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    {...register('message', {
                      required: 'Please enter your message.',
                      minLength: {
                        value: 15,
                        message: 'Please provide at least 15 characters describing your enquiry.',
                      },
                    })}
                    className="w-full px-3.5 py-3 text-base sm:text-sm bg-white border border-[#111315]/20 rounded-md text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                    placeholder="Share details of your delivery or logistics enquiry..."
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#C10510]">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] disabled:opacity-60 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                  >
                    {submitState.status === 'submitting' ? 'Sending Enquiry...' : 'Submit Enquiry'}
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
