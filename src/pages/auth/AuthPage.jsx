import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton';

export function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading, error, clearError, configStatus, signInWithGoogle } =
    useAuth();
  const [redirecting, setRedirecting] = useState(false);

  const destination = location.state?.from?.pathname || '/app';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(destination, { replace: true });
    }
  }, [destination, isAuthenticated, navigate]);

  const handleGoogleSignIn = async () => {
    clearError();
    setRedirecting(true);
    await signInWithGoogle();
    setRedirecting(false);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Continue your language-learning journey"
    >
      {!configStatus.configured && (
        <div
          className="p-3 rounded-3 mb-4 d-flex align-items-start gap-2"
          style={{
            background: 'var(--gs-warning-soft)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            fontSize: '0.82rem',
          }}
        >
          <ShieldAlert size={17} className="text-warning flex-shrink-0 mt-1" />
          <div>
            <strong>Cognito Configuration Required:</strong> Set{' '}
            <code>{configStatus.missingEnvKeys.join(', ')}</code> in your{' '}
            <code>.env</code> file to enable Google sign-in via AWS Cognito (ap-south-1).
          </div>
        </div>
      )}

      {error && (
        <div
          className="p-3 rounded-3 mb-4 d-flex align-items-start gap-2"
          role="alert"
          style={{
            background: 'var(--gs-danger-soft)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            fontSize: '0.84rem',
          }}
        >
          <AlertCircle size={17} className="text-danger flex-shrink-0 mt-1" />
          <span>{error}</span>
        </div>
      )}

      <GoogleSignInButton
        onClick={handleGoogleSignIn}
        loading={redirecting || isLoading}
        disabled={!configStatus.configured}
      />
    </AuthLayout>
  );
}
