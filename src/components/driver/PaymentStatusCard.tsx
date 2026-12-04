import React from 'react';
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { ParcelVerificationResult } from '../../services/parcelService';
import { formatTimestamp } from '../../utils/formatters';

interface PaymentStatusCardProps {
  result: ParcelVerificationResult;
  isVisualPreview?: boolean;
}

const STATUS_META = {
  PAID: {
    label: 'PAID',
    headline: 'Payment Received',
    defaultBody: 'Payment for this parcel has been confirmed.',
    containerClass: 'bg-[#ECFDF5] border-[#86EFAC]',
    headerBgClass: 'bg-[#15803D] text-[#FCFCFA]',
    textClass: 'text-[#14532D]',
    Icon: CheckCircle2,
  },
  UNPAID: {
    label: 'UNPAID',
    headline: 'Payment Outstanding',
    defaultBody: 'Payment has not been received for this parcel.',
    containerClass: 'bg-[#FEF2F2] border-[#FCA5A5]',
    headerBgClass: 'bg-[#B91C1C] text-[#FCFCFA]',
    textClass: 'text-[#7F1D1D]',
    Icon: XCircle,
  },
  UNABLE_TO_VERIFY: {
    label: 'UNABLE TO VERIFY',
    headline: 'Verification Incomplete',
    defaultBody:
      'Payment status could not be confirmed. Contact the RABEE office before proceeding.',
    containerClass: 'bg-[#FFFBEB] border-[#FCD34D]',
    headerBgClass: 'bg-[#B45309] text-[#FCFCFA]',
    textClass: 'text-[#78350F]',
    Icon: AlertTriangle,
  },
} as const;

export function PaymentStatusCard({
  result,
  isVisualPreview = false,
}: PaymentStatusCardProps) {
  const meta = STATUS_META[result.paymentStatus];
  const StatusIcon = meta.Icon;

  const formattedPaymentDate = formatTimestamp(result.paymentDate);
  const formattedVerifiedAt = formatTimestamp(result.verifiedAt);

  return (
    <section
      aria-live="polite"
      className={`rounded-xl border-2 overflow-hidden ${meta.containerClass}`}
    >
      <div className={`px-5 py-4 flex items-center justify-between gap-3 ${meta.headerBgClass}`}>
        <div className="flex items-center gap-3">
          <StatusIcon className="w-6 h-6 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase opacity-90">
              Payment Status
            </p>
            <p className="text-xl font-bold tracking-tight leading-tight">
              {meta.label}
            </p>
          </div>
        </div>
        {isVisualPreview && (
          <span className="text-[11px] font-semibold uppercase tracking-wide px-2 py-1 rounded bg-black/20">
            UI Preview
          </span>
        )}
      </div>

      <div className="p-5 space-y-4">
        <div>
          <p className={`text-base font-semibold ${meta.textClass}`}>{meta.headline}</p>
          <p className={`mt-1 text-sm leading-relaxed ${meta.textClass}`}>
            {result.reason || meta.defaultBody}
          </p>
        </div>

        <dl className="pt-4 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs font-medium text-[#10191C]/70">Parcel Barcode</dt>
            <dd className="mt-0.5 font-mono font-semibold text-[#0F3842] tabular-nums break-all">
              {result.barcode}
            </dd>
          </div>

          {formattedPaymentDate && (
            <div>
              <dt className="text-xs font-medium text-[#10191C]/70">Payment Date</dt>
              <dd className="mt-0.5 font-mono font-medium text-[#0F3842] tabular-nums">
                {formattedPaymentDate}
              </dd>
            </div>
          )}

          {formattedVerifiedAt && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-[#10191C]/70">
                Last Successful Verification
              </dt>
              <dd className="mt-0.5 font-mono font-medium text-[#0F3842] tabular-nums">
                {formattedVerifiedAt}
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
