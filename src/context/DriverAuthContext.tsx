import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  authService,
  DriverAuthActionResult,
  DriverAuthStatus,
  DriverLoginCredentials,
  DriverProfile,
  DriverSetupPayload,
} from '../services/authService';
import { setDriverToken, setUnauthorizedHandler } from '../services/api';

interface DriverAuthContextValue {
  driver: DriverProfile | null;
  isAuthenticated: boolean;
  authStatus: DriverAuthStatus | null;
  isLoadingStatus: boolean;
  refreshAuthStatus: () => Promise<void>;
  setupInitialCredentials: (payload: DriverSetupPayload) => Promise<DriverAuthActionResult>;
  login: (credentials: DriverLoginCredentials) => Promise<DriverAuthActionResult>;
  logout: () => Promise<void>;
}

const DriverAuthContext = createContext<DriverAuthContextValue | undefined>(undefined);

export function DriverAuthProvider({ children }: { children: React.ReactNode }) {
  const [driver, setDriver] = useState<DriverProfile | null>(null);
  const [authStatus, setAuthStatus] = useState<DriverAuthStatus | null>(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);

  const refreshAuthStatus = useCallback(async () => {
    setIsLoadingStatus(true);
    try {
      const status = await authService.getStatus();
      setAuthStatus(status);
    } catch {
      setAuthStatus({ configured: true, source: 'env' });
    } finally {
      setIsLoadingStatus(false);
    }
  }, []);

  useEffect(() => {
    refreshAuthStatus();
  }, [refreshAuthStatus]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setDriverToken(null);
      setDriver(null);
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const setupInitialCredentials = useCallback(
    async (payload: DriverSetupPayload) => {
      const result = await authService.setupInitialCredentials(payload);
      if (result.ok && result.driver) {
        setDriver(result.driver);
        setAuthStatus({ configured: true, source: 'claimed' });
      } else if (result.errorType === 'CONFLICT') {
        await refreshAuthStatus();
      }
      return result;
    },
    [refreshAuthStatus]
  );

  const login = useCallback(
    async (credentials: DriverLoginCredentials) => {
      const result = await authService.login(credentials);
      if (result.ok && result.driver) {
        setDriver(result.driver);
      } else if (result.errorType === 'UNCONFIGURED') {
        await refreshAuthStatus();
      }
      return result;
    },
    [refreshAuthStatus]
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setDriver(null);
  }, []);

  const value: DriverAuthContextValue = {
    driver,
    isAuthenticated: Boolean(driver),
    authStatus,
    isLoadingStatus,
    refreshAuthStatus,
    setupInitialCredentials,
    login,
    logout,
  };

  return <DriverAuthContext.Provider value={value}>{children}</DriverAuthContext.Provider>;
}

export function useDriverAuth(): DriverAuthContextValue {
  const context = useContext(DriverAuthContext);
  if (!context) {
    throw new Error('useDriverAuth must be used within a DriverAuthProvider');
  }
  return context;
}
