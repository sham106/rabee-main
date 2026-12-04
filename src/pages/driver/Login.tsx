import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AlertCircle, Eye, EyeOff, KeyRound, Loader2, Lock } from 'lucide-react';
import { BrandMark } from '../../components/common/BrandMark';
import { useDriverAuth } from '../../context/DriverAuthContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

interface DriverLoginFormValues {
  identifier: string;
  password: string;
}

interface DriverSetupFormValues {
  username: string;
  password: string;
  confirmPassword: string;
}

export default function DriverLogin() {
  useDocumentTitle(
    'Driver Login – RABEE Track & Pay Portal',
    'Sign in to the RABEE Driver Portal to verify parcel payment status.'
  );

  const {
    isAuthenticated,
    authStatus,
    isLoadingStatus,
    login,
    setupInitialCredentials,
  } = useDriverAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loginForm = useForm<DriverLoginFormValues>({
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const setupForm = useForm<DriverSetupFormValues>({
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/driver/track-pay', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onLoginSubmit = async (values: DriverLoginFormValues) => {
    setAuthError(null);
    setIsSubmitting(true);

    try {
      const result = await login(values);
      if (result.ok) {
        navigate('/driver/track-pay', { replace: true });
        return;
      }
      setAuthError(result.message || 'Sign-in could not be completed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSetupSubmit = async (values: DriverSetupFormValues) => {
    setAuthError(null);
    setIsSubmitting(true);

    try {
      const result = await setupInitialCredentials({
        username: values.username,
        password: values.password,
      });
      if (result.ok) {
        navigate('/driver/track-pay', { replace: true });
        return;
      }
      setAuthError(result.message || 'Could not save initial driver credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const needsInitialSetup = !isLoadingStatus && authStatus?.configured === false;

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14">
      <div className="w-full max-w-md">
        <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-6 sm:p-8 shadow-xs">
          <div className="mb-7">
            <BrandMark />
            <h1 className="mt-5 text-2xl font-bold text-[#111315] tracking-tight">
              {needsInitialSetup ? 'Initialize Driver Access' : 'Driver Portal Sign In'}
            </h1>
            <p className="mt-1.5 text-sm text-[#181B1E]/75 leading-relaxed">
              {needsInitialSetup
                ? 'Set the shared driver username and password once. Share these login details with your drivers.'
                : 'Enter the driver login details provided by RABEE operations to access the parcel payment verification portal.'}
            </p>
          </div>

          {isLoadingStatus && (
            <div className="py-10 flex flex-col items-center justify-center text-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-[#111315]" aria-hidden="true" />
              <p className="text-sm text-[#181B1E]/75">Checking portal status...</p>
            </div>
          )}

          {!isLoadingStatus && authError && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg border bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B] flex items-start gap-2.5 text-sm"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{authError}</p>
            </div>
          )}

          {!isLoadingStatus && needsInitialSetup && (
            <form onSubmit={setupForm.handleSubmit(onSetupSubmit)} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="setup-username"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                >
                  Shared Driver Username or Email
                </label>
                <input
                  id="setup-username"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  aria-invalid={setupForm.formState.errors.username ? 'true' : 'false'}
                  {...setupForm.register('username', {
                    required: 'Enter a driver username or email.',
                    minLength: {
                      value: 3,
                      message: 'Must be at least 3 characters.',
                    },
                  })}
                  className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                  placeholder="e.g. driver@rabee.mu"
                />
                {setupForm.formState.errors.username && (
                  <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                    {setupForm.formState.errors.username.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="setup-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                >
                  Driver Password
                </label>
                <div className="relative">
                  <input
                    id="setup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    aria-invalid={setupForm.formState.errors.password ? 'true' : 'false'}
                    {...setupForm.register('password', {
                      required: 'Enter a password.',
                      minLength: {
                        value: 8,
                        message: 'Password must be at least 8 characters.',
                      },
                    })}
                    className="w-full pl-3.5 pr-12 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                    placeholder="Minimum 8 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#181B1E]/65 hover:text-[#111315] rounded-md"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {setupForm.formState.errors.password && (
                  <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                    {setupForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="setup-confirm-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                >
                  Confirm Password
                </label>
                <input
                  id="setup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  aria-invalid={setupForm.formState.errors.confirmPassword ? 'true' : 'false'}
                  {...setupForm.register('confirmPassword', {
                    required: 'Confirm your password.',
                    validate: (val) =>
                      val === setupForm.getValues('password') || 'Passwords do not match.',
                  })}
                  className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                  placeholder="Re-enter password"
                />
                {setupForm.formState.errors.confirmPassword && (
                  <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                    {setupForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
              >
                <KeyRound className="w-4 h-4 text-[#FFFFFF]" aria-hidden="true" />
                <span>{isSubmitting ? 'Saving Credentials...' : 'Save & Enter Portal'}</span>
              </button>
            </form>
          )}

          {!isLoadingStatus && !needsInitialSetup && (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="driver-identifier"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                >
                  Driver Username or Email
                </label>
                <input
                  id="driver-identifier"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  aria-invalid={loginForm.formState.errors.identifier ? 'true' : 'false'}
                  {...loginForm.register('identifier', {
                    required: 'Please enter your issued driver username or email.',
                    minLength: {
                      value: 3,
                      message: 'Enter at least 3 characters.',
                    },
                  })}
                  className="w-full px-3.5 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                  placeholder="Issued driver username or email"
                />
                {loginForm.formState.errors.identifier && (
                  <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                    {loginForm.formState.errors.identifier.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="driver-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#111315] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="driver-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-invalid={loginForm.formState.errors.password ? 'true' : 'false'}
                    {...loginForm.register('password', {
                      required: 'Please enter your password.',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters.',
                      },
                    })}
                    className="w-full pl-3.5 pr-12 py-3 min-h-[48px] text-base sm:text-sm bg-white border border-[#111315]/20 rounded-lg text-[#181B1E] placeholder:text-[#181B1E]/40 focus:outline-none focus:border-[#111315] focus:ring-2 focus:ring-[#111315]/15"
                    placeholder="Enter issued password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#181B1E]/65 hover:text-[#111315] rounded-md"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#111315] hover:bg-[#090A0B] disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
              >
                <Lock className="w-4 h-4 text-[#FF4D55]" aria-hidden="true" />
                <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
              </button>
            </form>
          )}

          <p className="mt-5 pt-4 border-t border-[#111315]/10 text-xs text-[#181B1E]/70 leading-relaxed">
            No account registration is required. Driver access credentials are issued and
            managed directly by RABEE operations.
          </p>
        </div>
      </div>
    </div>
  );
}
