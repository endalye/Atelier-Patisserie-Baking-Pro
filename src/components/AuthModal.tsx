import React, { useEffect } from 'react';
import { AlertCircle, ChefHat, Loader2, ShieldCheck, UserCheck, X } from 'lucide-react';
import { useAuth } from './AuthContext';
import { useI18n } from '../i18n/I18nContext';

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function AuthModal() {
  const {
    user,
    authModalOpen,
    authModalMode,
    authModalReason,
    authBusy,
    authError,
    setAuthModalMode,
    closeAuthModal,
    signInWithGoogle,
    enterDemoMode,
    isDemoMode,
  } = useAuth();
  const { t } = useI18n();

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !authBusy) {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, authBusy, closeAuthModal]);

  if (!authModalOpen) return null;

  const isSignUp = authModalMode === 'signup';

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !authBusy) {
          closeAuthModal();
        }
      }}
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 dark:text-amber-400">
              <ChefHat className="w-4 h-4 shrink-0" />
              <span>{t('appBrand')}</span>
            </div>
            <h2
              id="auth-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-tight"
            >
              {isSignUp ? t('authModalSignUpTitle') : t('authModalSignInTitle')}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {authModalReason || (isSignUp ? t('authModalSignUpDesc') : t('authModalSignInDesc'))}
            </p>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            disabled={authBusy}
            aria-label={t('cancel')}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Mode Switcher */}
          <div
            className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg gap-1"
            role="tablist"
            aria-label={t('authModeSwitchAria')}
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isSignUp}
              onClick={() => setAuthModalMode('signin')}
              className={`py-2 text-xs font-medium rounded-md transition-colors ${
                !isSignUp
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {t('signIn')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignUp}
              onClick={() => setAuthModalMode('signup')}
              className={`py-2 text-xs font-medium rounded-md transition-colors ${
                isSignUp
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {t('authTabSignUp')}
            </button>
          </div>

          {/* Inline Error Alert */}
          {authError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-md bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300 leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {/* Primary Google OAuth Button */}
          <div className="space-y-3">
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signInWithGoogle()}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 px-4 py-2.5 text-sm font-semibold rounded-md bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors disabled:opacity-60 disabled:cursor-wait"
            >
              {authBusy ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  <span>{t('authGoogleLoading')}</span>
                </>
              ) : (
                <>
                  <GoogleMark />
                  <span>{t('continueWithGoogle')}</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center leading-relaxed">
              {isSignUp ? t('authGoogleNewUserNote') : t('authGoogleReturningNote')}
            </p>
          </div>

          {/* Divider */}
          {!user && !isDemoMode && (
            <div className="space-y-3 pt-1">
              <div className="relative flex items-center">
                <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
                <span className="px-3 text-[11px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {t('authOrDivider')}
                </span>
                <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
              </div>

              {/* Secondary Demo User Button directly below Google button */}
              <button
                type="button"
                disabled={authBusy}
                onClick={enterDemoMode}
                className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-60"
              >
                <UserCheck className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                <span>{t('tryDemoUser')}</span>
              </button>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed text-center">
                {t('demoModalDisclaimer')}
              </p>
            </div>
          )}

          {/* Security reassurance */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>{t('authIsolationNote')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
