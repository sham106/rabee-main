import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DETAILS } from '../../data/siteContent';
import { api, normalizeApiError } from '../../services/api';

export interface RequestField {
  name: string;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'date' | 'number' | 'select' | 'textarea';
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  autoComplete?: string;
  min?: string;
  /** Span both columns on larger screens. */
  wide?: boolean;
}

interface RequestFormPageProps {
  kicker: string;
  title: string;
  intro: string;
  formTitle: string;
  submitLabel: string;
  /** Email subject sent to RABEE. The server matches on this prefix. */
  subject: string;
  /** Must include `fullName`, `phone` and `email`; `company` is passed through when present. */
  fields: RequestField[];
  defaultValues?: Record<string, string>;
}

type Values = Record<string, string>;

const inputClass =
  'w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15';

function validateField(field: RequestField, raw: string): true | string {
  const value = (raw ?? '').trim();
  if (!value) return field.required ? 'Please fill in this field.' : true;
  if (field.name === 'fullName' && value.length < 2) return 'Name must be at least 2 characters.';
  if (field.type === 'tel' && !/^[0-9+\-\s()]{7,20}$/.test(value)) {
    return 'Please enter a valid phone number.';
  }
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return 'Please enter a valid email address, or leave it empty.';
  }
  if (field.type === 'date' && field.min && value < field.min) {
    return 'Please choose today or a later date.';
  }
  if (field.type === 'number' && (!/^\d+$/.test(value) || Number(value) < 1)) {
    return 'Please enter a whole number of 1 or more.';
  }
  return true;
}

export function RequestFormPage({
  kicker,
  title,
  intro,
  formTitle,
  submitLabel,
  subject,
  fields,
  defaultValues = {},
}: RequestFormPageProps) {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'direct' | 'error';
    message?: string;
    mailtoHref?: string;
    whatsappHref?: string;
  }>({ status: 'idle' });

  const initialValues: Values = Object.fromEntries(
    fields.map((field) => [field.name, defaultValues[field.name] ?? ''])
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ defaultValues: initialValues });

  const onSubmit = async (values: Values) => {
    setSubmitState({ status: 'submitting' });

    const message = fields
      .filter((field) => values[field.name]?.trim())
      .map((field) => `${field.label}: ${values[field.name].trim()}`)
      .join('\n');

    // If the server cannot send the email, the visitor can still send the same details themselves.
    const showDirectLinks = () =>
      setSubmitState({
        status: 'direct',
        message: 'Your request has not been sent yet. Choose how to send it to RABEE:',
        whatsappHref: `${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
          `Hello RABEE,\n${subject}\n${message}`
        )}`,
        mailtoHref: `${CONTACT_DETAILS.emailHref}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(message)}`,
      });

    try {
      const response = await api.post<{ success?: boolean; message?: string }>('/api/contact', {
        fullName: values.fullName,
        company: values.company ?? '',
        email: values.email,
        phone: values.phone,
        subject,
        message,
      });
      if (response.data && typeof response.data === 'object' && response.data.success) {
        setSubmitState({
          status: 'success',
          message: response.data.message || 'Thank you. The RABEE team has received your request.',
        });
        reset(initialValues);
        return;
      }
      showDirectLinks();
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.status === 400) {
        setSubmitState({ status: 'error', message: normalized.message });
        return;
      }
      showDirectLinks();
    }
  };

  const renderField = (field: RequestField) => {
    const id = `request-${field.name}`;
    const error = errors[field.name]?.message;
    const common = {
      id,
      className: inputClass,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? `${id}-error` : undefined,
      ...register(field.name, { validate: (value) => validateField(field, value) }),
    };

    return (
      <div key={field.name} className={field.wide ? 'sm:col-span-2' : ''}>
        <label htmlFor={id} className="block text-xs font-semibold text-[#111315] mb-1.5">
          {field.label}{' '}
          {field.required ? (
            <span className="text-[#C10510]">*</span>
          ) : (
            <span className="font-normal text-[#181B1E]/60">(optional)</span>
          )}
        </label>
        {field.type === 'select' ? (
          <select {...common}>
            <option value="">Please choose</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : field.type === 'textarea' ? (
          <textarea {...common} rows={3} maxLength={1000} placeholder={field.placeholder} />
        ) : (
          <input
            {...common}
            type={field.type ?? 'text'}
            min={field.min}
            maxLength={120}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
          />
        )}
        {error && (
          <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-[#C10510]">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <div>
      <section className="border-b border-[#111315]/10 bg-[#F4F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
          <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2.5">{kicker}</p>
          <h1 className="max-w-3xl text-[clamp(1.85rem,5vw,3rem)] font-bold tracking-tight text-[#111315] leading-[1.1] text-balance">
            {title}
          </h1>
          <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-lg text-[#181B1E]/80 leading-relaxed max-w-[60ch]">
            {intro}
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 border border-[#111315]/12 rounded-2xl p-5 sm:p-8">
            <h2 className="text-xl font-semibold text-[#111315] mb-1">{formTitle}</h2>
            <p className="text-sm text-[#181B1E]/75 mb-6">
              Fields marked with <span className="text-[#C10510]">*</span> are required.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">{fields.map(renderField)}</div>
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="mt-6 w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[50px] text-sm font-semibold text-white bg-[#E30613] hover:bg-[#C10510] disabled:opacity-60 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
              >
                {submitState.status === 'submitting' ? 'Sending…' : submitLabel}
              </button>
            </form>

            {/* Below the button, so the result is on screen right where the visitor pressed send */}
            {submitState.status === 'success' && (
              <div
                role="status"
                className="mt-6 p-4 rounded-lg border flex items-start gap-3 text-sm bg-[#ECFDF5] border-[#BBF7D0] text-[#166534]"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <p className="leading-relaxed">{submitState.message}</p>
              </div>
            )}
            {submitState.status === 'error' && (
              <div
                role="alert"
                className="mt-6 p-4 rounded-lg border flex items-start gap-3 text-sm bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
              >
                <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <p className="leading-relaxed">{submitState.message}</p>
              </div>
            )}
            {submitState.status === 'direct' && (
              <div
                role="status"
                className="mt-6 p-4 rounded-xl border border-[#111315]/15 bg-[#F4F4F6] space-y-3 text-sm"
              >
                <p className="font-semibold text-[#111315]">{submitState.message}</p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={submitState.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={submitState.mailtoHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] font-semibold text-[#111315] bg-white border border-[#111315]/20 hover:border-[#111315]/45 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#E30613] shrink-0" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <h2 className="text-lg font-bold text-[#111315]">Prefer to talk to us?</h2>
            <div className="mt-2 flex flex-col items-start text-sm font-semibold text-[#111315]">
              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#C10510] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                WhatsApp {CONTACT_DETAILS.phoneDisplay}
              </a>
              <a
                href={CONTACT_DETAILS.telHref}
                className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#C10510] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C10510]" aria-hidden="true" />
                Call {CONTACT_DETAILS.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
