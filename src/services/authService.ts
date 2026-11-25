import { api, normalizeApiError, setDriverToken } from './api';

export interface DriverProfile {
  id: string;
  name: string;
  identifier: string;
}

export interface DriverLoginCredentials {
  identifier: string;
  password: string;
}

export interface DriverSetupPayload {
  username: string;
  password: string;
}

export interface DriverAuthStatus {
  configured: boolean;
  source: 'env' | 'claimed' | 'unconfigured';
}

export interface DriverAuthActionResult {
  ok: boolean;
  errorType?:
    | 'UNCONFIGURED'
    | 'INVALID_CREDENTIALS'
    | 'CONFLICT'
    | 'BAD_REQUEST'
    | 'NETWORK'
    | 'TIMEOUT'
    | 'SERVER';
  message?: string;
  token?: string;
  driver?: DriverProfile;
}

interface AuthApiResponse {
  token?: string;
  driver?: {
    id?: string;
    name?: string;
    identifier?: string;
  };
  message?: string;
  code?: string;
}

export const authService = {
  async getStatus(): Promise<DriverAuthStatus> {
    const response = await api.get<DriverAuthStatus>('/api/auth/driver/status');
    return response.data;
  },

  async setupInitialCredentials(
    payload: DriverSetupPayload
  ): Promise<DriverAuthActionResult> {
    try {
      const response = await api.post<AuthApiResponse>('/api/auth/driver/setup', {
        username: payload.username.trim(),
        password: payload.password,
      });

      const data = response.data;
      if (!data?.token) {
        return {
          ok: false,
          errorType: 'SERVER',
          message: 'Unexpected response while initializing driver credentials.',
        };
      }

      setDriverToken(data.token);
      return {
        ok: true,
        token: data.token,
        driver: {
          id: data.driver?.id || 'driver-general',
          name: data.driver?.name || 'RABEE Driver',
          identifier: data.driver?.identifier || payload.username.trim(),
        },
      };
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.status === 409) {
        return {
          ok: false,
          errorType: 'CONFLICT',
          message: normalized.message,
        };
      }
      if (normalized.kind === 'BAD_REQUEST') {
        return {
          ok: false,
          errorType: 'BAD_REQUEST',
          message: normalized.message,
        };
      }
      return {
        ok: false,
        errorType: 'SERVER',
        message: normalized.message,
      };
    }
  },

  async login(credentials: DriverLoginCredentials): Promise<DriverAuthActionResult> {
    try {
      const response = await api.post<AuthApiResponse>('/api/auth/driver/login', {
        identifier: credentials.identifier.trim(),
        password: credentials.password,
      });

      const data = response.data;
      if (
        typeof data !== 'object' ||
        data === null ||
        typeof data.token !== 'string' ||
        data.token.length === 0
      ) {
        return {
          ok: false,
          errorType: 'SERVER',
          message: 'Unexpected response from authentication server.',
        };
      }

      setDriverToken(data.token);

      return {
        ok: true,
        token: data.token,
        driver: {
          id: data.driver?.id || 'driver-general',
          name: data.driver?.name || 'RABEE Driver',
          identifier: data.driver?.identifier || credentials.identifier.trim(),
        },
      };
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.status === 503) {
        return {
          ok: false,
          errorType: 'UNCONFIGURED',
          message: normalized.message,
        };
      }
      if (normalized.kind === 'UNAUTHORIZED') {
        return {
          ok: false,
          errorType: 'INVALID_CREDENTIALS',
          message: 'Invalid driver username/email or password. Please verify and try again.',
        };
      }
      if (normalized.kind === 'TIMEOUT') {
        return {
          ok: false,
          errorType: 'TIMEOUT',
          message: 'Sign-in request timed out. Please check your mobile connection.',
        };
      }
      if (normalized.kind === 'NETWORK') {
        return {
          ok: false,
          errorType: 'NETWORK',
          message: normalized.message,
        };
      }
      return {
        ok: false,
        errorType: 'SERVER',
        message: normalized.message,
      };
    }
  },

  async logout(): Promise<void> {
    try {
      await api.post('/api/auth/driver/logout');
    } catch {
      // Clear local memory token regardless of server response
    } finally {
      setDriverToken(null);
    }
  },
};
