import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Loader2, Search, X } from 'lucide-react';
import { BarcodeScannerModal } from '../../components/driver/BarcodeScannerModal';
import { PaymentStatusCard } from '../../components/driver/PaymentStatusCard';
import { useDriverAuth } from '../../context/DriverAuthContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  parcelService,
  ParcelVerificationResult,
} from '../../services/parcelService';
import { isValidBarcode, sanitizeBarcode } from '../../utils/formatters';

export default function TrackPay() {
  useDocumentTitle(
    'Parcel Payment Verification – RABEE Driver Portal',
    'Verify parcel payment status by scanning a barcode or entering the barcode manually.'
  );

  const { isAuthenticated } = useDriverAuth();
  const navigate = useNavigate();

  const [barcodeInput, setBarcodeInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [verificationResult, setVerificationResult] =
    useState<ParcelVerificationResult | null>(null);
  const resultSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/driver/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const scrollResultIntoViewOnMobile = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        resultSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 60);
    }
  }, []);

  const runVerification = useCallback(
    async (rawBarcode: string) => {
      const cleaned = sanitizeBarcode(rawBarcode);
      setBarcodeInput(cleaned);
      setValidationError(null);

      if (!cleaned) {
        setValidationError('Enter or scan a parcel barcode to check payment status.');
        return;
      }

      if (!isValidBarcode(cleaned)) {
        setValidationError(
          'Barcode must be 4–40 characters using letters, numbers, hyphens, or underscores.'
        );
        return;
      }

      setIsChecking(true);
      try {
        const response = await parcelService.verifyPayment(cleaned);
        setVerificationResult(response);
        scrollResultIntoViewOnMobile();
      } finally {
        setIsChecking(false);
      }
    },
    [scrollResultIntoViewOnMobile]
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runVerification(barcodeInput);
  };

  const handleBarcodeDetected = useCallback(
    (detectedCode: string) => {
      setScannerOpen(false);
      runVerification(detectedCode);
    },
    [runVerification]
  );

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        {/* Left / Primary Action Panel */}
        <div className="lg:col-span-6 bg-[#FAFAF8] border border-[#142B45]/12 rounded-xl p-5 sm:p-7 space-y-5 sm:space-y-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#142B45] tracking-tight">
              Parcel Payment Verification
            </h1>
            <p className="mt-1.5 sm:mt-2 text-sm text-[#252B33]/80 leading-relaxed">
              Scan the parcel barcode with your device camera or type the code manually, then
              check the payment status before handover.
            </p>
          </div>

          {/* Camera Scan Action */}
          <button
            type="button"
            onClick={() => setScannerOpen(true)}
            disabled={isChecking}
            className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[#142B45] bg-[#E87932] hover:bg-[#D46722] hover:text-[#FAFAF8] disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B45]"
          >
            <Camera className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Scan Parcel Barcode</span>
          </button>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-[#142B45]/12" />
            <span className="px-3 text-xs font-medium text-[#252B33]/55">
              or enter manually
            </span>
            <div className="flex-grow border-t border-[#142B45]/12" />
          </div>

          {/* Manual Input Form */}
          <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="parcel-barcode-input"
                className="block text-xs font-semibold uppercase tracking-wide text-[#142B45] mb-1.5"
              >
                Parcel Barcode
              </label>
              <div className="relative">
                <input
                  id="parcel-barcode-input"
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoComplete="off"
                  spellCheck={false}
                  value={barcodeInput}
                  onChange={(e) => {
                    setBarcodeInput(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  aria-invalid={validationError ? 'true' : 'false'}
                  placeholder="e.g. PARCEL123456"
                  className="w-full pl-3.5 pr-12 py-3 min-h-[48px] text-base font-mono uppercase tracking-wider bg-white border border-[#142B45]/25 rounded-lg text-[#142B45] placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-[#252B33]/40 focus:outline-none focus:border-[#142B45] focus:ring-2 focus:ring-[#142B45]/15"
                />
                {barcodeInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setBarcodeInput('');
                      setValidationError(null);
                    }}
                    aria-label="Clear barcode input"
                    className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#252B33]/55 hover:text-[#142B45] rounded-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {validationError && (
                <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                  {validationError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isChecking}
              className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#FAFAF8] bg-[#142B45] hover:bg-[#0E1F33] disabled:opacity-70 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87932]"
            >
              {isChecking ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#E87932]" aria-hidden="true" />
                  <span>Verifying Payment Status...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-[#E87932]" aria-hidden="true" />
                  <span>Check Payment Status</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right / Verification Result Area */}
        <div ref={resultSectionRef} className="lg:col-span-6 space-y-5 scroll-mt-16">
          {isChecking && (
            <div
              role="status"
              className="bg-[#FAFAF8] border border-[#142B45]/12 rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[200px] sm:min-h-[240px]"
            >
              <Loader2 className="w-8 h-8 animate-spin text-[#142B45] mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#142B45]">
                Checking payment status...
              </p>
              <p className="mt-1 text-xs font-mono text-[#252B33]/70 tabular-nums">
                {sanitizeBarcode(barcodeInput)}
              </p>
            </div>
          )}

          {!isChecking && verificationResult && (
            <PaymentStatusCard result={verificationResult} />
          )}

          {!isChecking && !verificationResult && (
            <div className="bg-[#FAFAF8] border border-[#142B45]/12 rounded-xl p-6 sm:p-8 text-center min-h-[180px] sm:min-h-[240px] flex flex-col items-center justify-center">
              <p className="text-sm font-semibold text-[#142B45]">
                Ready for Verification
              </p>
              <p className="mt-1.5 text-sm text-[#252B33]/75 max-w-sm leading-relaxed">
                Scan or enter a parcel barcode and tap Check Payment Status to view confirmed
                payment status here.
              </p>
            </div>
          )}
        </div>
      </div>

      <BarcodeScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onDetected={handleBarcodeDetected}
      />
    </div>
  );
}
