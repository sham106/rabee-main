import axios from 'axios';
import { api, normalizeApiError } from './api';
import { isValidBarcode, sanitizeBarcode } from '../utils/formatters';

export type PaymentStatus = 'PAID' | 'UNPAID' | 'UNABLE_TO_VERIFY';

export interface ParcelVerificationResult {
  success: boolean;
  barcode: string;
  paymentStatus: PaymentStatus;
  paymentDate: string | null;
  verifiedAt: string | null;
  reason?: string;
}

interface VerifyPaymentApiResponse {
  success?: boolean;
  barcode?: string;
  paymentStatus?: string;
  paymentDate?: string | null;
  verifiedAt?: string | null;
  message?: string;
}

const VALID_PAYMENT_STATUSES: ReadonlySet<string> = new Set([
  'PAID',
  'UNPAID',
  'UNABLE_TO_VERIFY',
]);

export const parcelService = {
  async verifyPayment(rawBarcode: string): Promise<ParcelVerificationResult> {
    const barcode = sanitizeBarcode(rawBarcode);

    if (!isValidBarcode(barcode)) {
      return {
        success: false,
        barcode: barcode || rawBarcode.trim(),
        paymentStatus: 'UNABLE_TO_VERIFY',
        paymentDate: null,
        verifiedAt: null,
        reason: 'Invalid barcode format. Please scan again or verify the parcel label.',
      };
    }

    try {
      const response = await api.post<VerifyPaymentApiResponse>(
        '/api/parcels/verify-payment',
        { barcode }
      );

      const data = response.data;
      if (
        typeof data !== 'object' ||
        data === null ||
        typeof data.paymentStatus !== 'string' ||
        !VALID_PAYMENT_STATUSES.has(data.paymentStatus)
      ) {
        return {
          success: false,
          barcode,
          paymentStatus: 'UNABLE_TO_VERIFY',
          paymentDate: null,
          verifiedAt: null,
          reason:
            'Received an incomplete verification response. Contact the RABEE office before proceeding.',
        };
      }

      const status = data.paymentStatus as PaymentStatus;
      return {
        success: Boolean(data.success),
        barcode: typeof data.barcode === 'string' && data.barcode ? data.barcode : barcode,
        paymentStatus: status,
        paymentDate: typeof data.paymentDate === 'string' ? data.paymentDate : null,
        verifiedAt: typeof data.verifiedAt === 'string' ? data.verifiedAt : null,
        reason: typeof data.message === 'string' ? data.message : undefined,
      };
    } catch (error) {
      // Extract structured UNABLE_TO_VERIFY message returned by backend on 502/503/504
      if (axios.isAxiosError(error) && error.response?.data) {
        const errData = error.response.data as VerifyPaymentApiResponse;
        if (
          typeof errData === 'object' &&
          errData !== null &&
          typeof errData.paymentStatus === 'string' &&
          VALID_PAYMENT_STATUSES.has(errData.paymentStatus)
        ) {
          return {
            success: false,
            barcode: typeof errData.barcode === 'string' ? errData.barcode : barcode,
            paymentStatus: errData.paymentStatus as PaymentStatus,
            paymentDate: null,
            verifiedAt: null,
            reason:
              errData.message ||
              'Payment status could not be confirmed. Contact the RABEE office before proceeding.',
          };
        }
      }

      const normalized = normalizeApiError(error);
      return {
        success: false,
        barcode,
        paymentStatus: 'UNABLE_TO_VERIFY',
        paymentDate: null,
        verifiedAt: null,
        reason: `${normalized.message} Contact the RABEE office before proceeding.`,
      };
    }
  },
};
