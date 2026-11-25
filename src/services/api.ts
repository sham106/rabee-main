import axios, { AxiosError, AxiosInstance } from 'axios';
import { API_BASE_URL } from '../utils/env';

// Hold Bearer token strictly in JS memory (never localStorage or sessionStorage)
let inMemoryDriverToken: string | null = null;
let unauthorizedHandler: (() => void) | null = null;

export function getDriverToken(): string | null {
  return inMemoryDriverToken;
}

export function setDriverToken(token: string | null): void {
  inMemoryDriverToken = token;
}

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getDriverToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || '';
      const isLoginRequest = requestUrl.includes('/api/auth/driver/login');
      if (!isLoginRequest) {
        setDriverToken(null);
        unauthorizedHandler?.();
      }
    }
    return Promise.reject(error);
  }
);

export function normalizeApiError(error: unknown): {
  kind: 'TIMEOUT' | 'NETWORK' | 'UNAUTHORIZED' | 'SERVER' | 'BAD_REQUEST' | 'UNKNOWN';
  status?: number;
  message: string;
} {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.message.toLowerCase().includes('timeout')) {
      return {
        kind: 'TIMEOUT',
        message: 'The request timed out. Please try again or contact the office.',
      };
    }
    if (!error.response) {
      return {
        kind: 'NETWORK',
        message: 'Unable to reach the RABEE server. Check your connection.',
      };
    }

    const status = error.response.status;
    const serverMsg =
      typeof error.response.data === 'object' &&
      error.response.data !== null &&
      'message' in error.response.data &&
      typeof (error.response.data as { message?: unknown }).message === 'string'
        ? (error.response.data as { message: string }).message
        : null;

    if (status === 401 || status === 403) {
      return {
        kind: 'UNAUTHORIZED',
        status,
        message: serverMsg || 'Your session is invalid or has expired. Please sign in again.',
      };
    }
    if (status >= 400 && status < 500) {
      return {
        kind: 'BAD_REQUEST',
        status,
        message: serverMsg || 'Please verify the details entered and try again.',
      };
    }
    if (status >= 500) {
      return {
        kind: 'SERVER',
        status,
        message: serverMsg || 'The service is temporarily unavailable. Please contact the office.',
      };
    }
    return {
      kind: 'UNKNOWN',
      status,
      message: serverMsg || 'Request could not be completed. Please try again.',
    };
  }

  return {
    kind: 'UNKNOWN',
    message: 'An unexpected error occurred.',
  };
}
