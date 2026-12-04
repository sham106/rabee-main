import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { AlertTriangle, Camera, Keyboard, X } from 'lucide-react';

interface BarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDetected: (barcode: string) => void;
}

export function BarcodeScannerModal({
  isOpen,
  onClose,
  onDetected,
}: BarcodeScannerModalProps) {
  const [cameraState, setCameraState] = useState<'initializing' | 'active' | 'error'>('initializing');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const hasDetectedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    hasDetectedRef.current = false;
    setCameraState('initializing');
    setErrorMessage('');

    const startScanner = async () => {
      // Wait a tick for the DOM container #rabee-qr-reader to mount
      await new Promise((resolve) => setTimeout(resolve, 60));
      if (!isMounted) return;

      const container = document.getElementById('rabee-qr-reader');
      if (!container) return;

      try {
        const html5QrCode = new Html5Qrcode('rabee-qr-reader', false);
        scannerRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: (viewfinderWidth, viewfinderHeight) => {
              const width = Math.min(Math.floor(viewfinderWidth * 0.8), 300);
              const height = Math.min(Math.floor(viewfinderHeight * 0.48), 160);
              return { width: Math.max(width, 180), height: Math.max(height, 100) };
            },
            aspectRatio: 1.333,
          },
          (decodedText) => {
            if (hasDetectedRef.current) return;
            hasDetectedRef.current = true;
            const cleaned = decodedText.trim();
            if (cleaned) {
              onDetected(cleaned);
            }
          },
          () => {
            // Frame without barcode — intentionally ignored during live scan
          }
        );

        if (isMounted) {
          setCameraState('active');
        }
      } catch (err) {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : String(err);
        const lower = msg.toLowerCase();

        let friendly =
          'Unable to start the device camera. Please enter the parcel barcode manually.';
        if (lower.includes('permission') || lower.includes('notallowed')) {
          friendly =
            'Camera permission was denied. Allow camera access in your browser settings or enter the barcode manually.';
        } else if (lower.includes('notfound') || lower.includes('no camera')) {
          friendly =
            'No camera was detected on this device. Please enter the parcel barcode manually.';
        } else if (lower.includes('secure') || lower.includes('https')) {
          friendly =
            'Camera access requires a secure HTTPS connection. Please enter the barcode manually.';
        }

        setCameraState('error');
        setErrorMessage(friendly);
      }
    };

    startScanner();

    return () => {
      isMounted = false;
      const instance = scannerRef.current;
      scannerRef.current = null;
      if (instance) {
        const stopPromise = instance.isScanning ? instance.stop() : Promise.resolve();
        stopPromise
          .catch(() => undefined)
          .finally(() => {
            try {
              instance.clear();
            } catch {
              // Ignore cleanup errors if element already removed
            }
          });
      }
    };
  }, [isOpen, onDetected]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-dialog-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#090A0B]/80 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-lg bg-[#FFFFFF] rounded-t-2xl sm:rounded-xl border border-[#111315]/15 overflow-hidden shadow-xl">
        <div className="bg-[#C10510] text-[#FFFFFF]">
          <div className="sm:hidden pt-2.5 flex justify-center" aria-hidden="true">
            <span className="w-10 h-1 rounded-full bg-[#FFFFFF]/35" />
          </div>
          <div className="px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-[#FFFFFF]" aria-hidden="true" />
              <h2 id="scanner-dialog-title" className="text-base font-semibold text-[#FFFFFF]">
                Scan Parcel Barcode
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close barcode scanner"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4">
          {cameraState !== 'error' && (
            <>
              <p className="text-sm text-[#181B1E]/80">
                Position the parcel barcode within the camera frame. Detection happens
                automatically.
              </p>

              <div className="relative w-full aspect-[4/3] bg-[#090A0B] rounded-xl overflow-hidden border border-[#111315]/15">
                <div id="rabee-qr-reader" className="w-full h-full" />
                {cameraState === 'initializing' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#9A040C] text-[#FFFFFF] p-4 text-center">
                    <div className="w-7 h-7 border-2 border-[#FFFFFF] border-t-transparent rounded-full animate-spin mb-3" />
                    <p className="text-sm font-medium">Requesting camera access...</p>
                  </div>
                )}
              </div>
            </>
          )}

          {cameraState === 'error' && (
            <div className="p-4 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] space-y-2">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">Camera Unavailable</p>
                  <p className="text-sm mt-1 leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#111315] bg-[#F4F4F6] hover:bg-[#E7E7EC] rounded-lg transition-colors"
          >
            <Keyboard className="w-4 h-4" aria-hidden="true" />
            <span>Enter Barcode Manually</span>
          </button>
        </div>
      </div>
    </div>
  );
}
