import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from './AuthLayout';

export function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, restoreSession, configStatus } = useAuth();
  const [asyncError, setAsyncError] = useState(null);

  const oauthError = searchParams.get('error');
  const oauthErrorDescription = searchParams.get('error_description');
  const code = searchParams.get('code');

  const syncError = !configStatus.configured
    ? 'AWS Cognito environment variables are not configured.'
    : oauthError
      ? oauthErrorDescription || `OAuth authentication rejected (${oauthError}).`
      : !isAuthenticated && !code
        ? 'Invalid OAuth callback: authorization code is missing.'
        : null;

  const callbackError = syncError || asyncError;

  useEffect(() => {
    if (syncError) return;

    if (isAuthenticated) {
      navigate('/app', { replace: true });
      return;
    }

    let cancelled = false;
    const verifyCallback = async () => {
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const user = await restoreSession();
        if (cancelled) return;
        if (user?.sub) {
          navigate('/app', { replace: true });
          return;
        }
        await new Promise((r) => setTimeout(r, 400));
      }
      if (!cancelled) {
        setAsyncError(
          'Unable to complete Google sign-in. The authorization code may be invalid or expired.'
        );
      }
    };

    verifyCallback();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, navigate, restoreSession, syncError]);

  return (
    <AuthLayout
      title={callbackError ? 'Sign-in could not be completed' : 'Completing Google sign-in'}
      subtitle={
        callbackError
          ? 'Please return to sign in and try again.'
          : 'Exchanging authorization code with AWS Cognito...'
      }
    >
      {callbackError ? (
        <div className="d-flex flex-column gap-3">
          <div
            className="p-3 rounded-3 d-flex align-items-start gap-2"
            style={{
              background: 'var(--gs-danger-soft)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              fontSize: '0.86rem',
            }}
          >
            <AlertCircle size={17} className="text-danger flex-shrink-0 mt-1" />
            <span>{callbackError}</span>
          </div>
          <Link to="/auth/sign-in" className="gs-btn-primary w-100">
            Return to Sign In
          </Link>
        </div>
      ) : (
        <div className="text-center py-4">
          <div className="spinner-border text-info mb-3" role="status" aria-label="Signing in" />
          <div className="gs-text-muted" style={{ fontSize: '0.88rem' }}>
            Validating PKCE token &amp; loading your SpeakAI workspace...
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
