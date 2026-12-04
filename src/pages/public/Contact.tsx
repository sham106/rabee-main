import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Clock, Mail, MapPin, Phone, AlertCircle } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../../data/siteContent';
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
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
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

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: 'submitting' });

    try {
      const response = await api.post<{ message?: string }>('/api/contact', values);
      setSubmitState({
        status: 'success',
        message:
          response.data?.message ||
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
      {/* Header */}
      <section className="border-b border-[#0F3842]/10 bg-[#EFF3F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.03em] text-[#94660E] mb-2.5">
              Contact RABEE
            </p>
            <h1 className="text-[clamp(1.85rem,5vw,3rem)] font-bold tracking-tight text-[#0F3842] leading-[1.1] text-balance">
              Arrange a pickup or speak directly with our team.
            </h1>
            <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-lg text-[#10191C]/80 leading-relaxed max-w-[60ch]">
              Reach out for express parcel delivery, scheduled business runs, or door-to-door
              distribution across Mauritius.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-16 lg:py-20 bg-[#FCFCFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Information Placeholders (Second on mobile so form is reachable immediately) */}
          <aside className="order-2 lg:order-1 lg:col-span-5 space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#0F3842] mb-2.5 sm:mb-3">
                Office &amp; Direct Channels
              </h2>
              <p className="text-sm text-[#10191C]/75 leading-relaxed">
                {CONTACT_PLACEHOLDERS.notice}
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6 pt-2 border-t border-[#0F3842]/10">
              <div className="flex items-start gap-3.5 pt-3 sm:pt-4">
                <MapPin className="w-5 h-5 text-[#94660E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F3842]">
                    {CONTACT_PLACEHOLDERS.officeLabel}
                  </h3>
                  <p className="mt-1 text-sm text-[#10191C]/80">
                    {CONTACT_PLACEHOLDERS.addressLines[0]}
                    <br />
                    {CONTACT_PLACEHOLDERS.addressLines[1]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#94660E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F3842]">Telephone</h3>
                  <p className="mt-1 text-sm text-[#10191C]/80 tabular-nums">
                    {CONTACT_PLACEHOLDERS.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#94660E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F3842]">Email</h3>
                  <p className="mt-1 text-sm text-[#10191C]/80 break-all">
                    {CONTACT_PLACEHOLDERS.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#94660E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F3842]">Office Hours</h3>
                  <p className="mt-1 text-sm text-[#10191C]/80 tabular-nums">
                    {CONTACT_PLACEHOLDERS.hoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact Enquiry Form (First on mobile for immediate access) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="bg-[#FCFCFA] border border-[#0F3842]/12 rounded-xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-[#0F3842] mb-1">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#10191C]/75 mb-6">
                Fields marked with <span className="text-[#B91C1C]">*</span> are required.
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0F3842] mb-1.5"
                    >
                      Full Name <span className="text-[#B91C1C]">*</span>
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
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#0F3842]/20 rounded-md text-[#10191C] placeholder:text-[#10191C]/40 focus:outline-none focus:border-[#0F3842] focus:ring-2 focus:ring-[#0F3842]/15"
                      placeholder="Your name"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0F3842] mb-1.5"
                    >
                      Company / Organisation
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      {...register('company')}
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#0F3842]/20 rounded-md text-[#10191C] placeholder:text-[#10191C]/40 focus:outline-none focus:border-[#0F3842] focus:ring-2 focus:ring-[#0F3842]/15"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0F3842] mb-1.5"
                    >
                      Email Address <span className="text-[#B91C1C]">*</span>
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
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#0F3842]/20 rounded-md text-[#10191C] placeholder:text-[#10191C]/40 focus:outline-none focus:border-[#0F3842] focus:ring-2 focus:ring-[#0F3842]/15"
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0F3842] mb-1.5"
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
                      className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#0F3842]/20 rounded-md text-[#10191C] placeholder:text-[#10191C]/40 focus:outline-none focus:border-[#0F3842] focus:ring-2 focus:ring-[#0F3842]/15"
                      placeholder="+230 ..."
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0F3842] mb-1.5"
                  >
                    Subject <span className="text-[#B91C1C]">*</span>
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
                    className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#0F3842]/20 rounded-md text-[#10191C] placeholder:text-[#10191C]/40 focus:outline-none focus:border-[#0F3842] focus:ring-2 focus:ring-[#0F3842]/15"
                    placeholder="e.g., Commercial Parcel Delivery Enquiry"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#0F3842] mb-1.5"
                  >
                    Message <span className="text-[#B91C1C]">*</span>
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
                    className="w-full px-3.5 py-3 text-base sm:text-sm bg-white border border-[#0F3842]/20 rounded-md text-[#10191C] placeholder:text-[#10191C]/40 focus:outline-none focus:border-[#0F3842] focus:ring-2 focus:ring-[#0F3842]/15"
                    placeholder="Share details of your delivery or logistics enquiry..."
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#FCFCFA] bg-[#0F3842] hover:bg-[#0A272E] disabled:opacity-60 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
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
