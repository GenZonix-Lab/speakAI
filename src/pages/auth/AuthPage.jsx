import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, KeyRound, AlertCircle } from 'lucide-react';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { cognitoAuthAdapter } from '../../services/auth/cognitoBoundary';
import { useApp } from '../../context/AppContext';

export function AuthPage({ mode = 'sign-in' }) {
  const navigate = useNavigate();
  const { enterPreviewWorkspace } = useApp();
  const [notice, setNotice] = useState(null);
  const providerStatus = cognitoAuthAdapter.getProviderStatus();
  const isSignUp = mode === 'sign-up';

  const handleCognitoAction = async (providerHint) => {
    const result = await cognitoAuthAdapter.initiateHostedSignIn(providerHint);
    if (result.status === 'unconfigured') {
      setNotice(result.message);
    }
  };

  const handleEnterPreview = () => {
    enterPreviewWorkspace();
    navigate('/app');
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3"
      style={{
        background: 'var(--gs-bg-base)',
        backgroundImage: 'var(--gs-grad-glow)',
      }}
    >
      <div className="gs-card p-4 p-md-5 w-100" style={{ maxWidth: 480 }}>
        <div className="mb-4 text-center">
          <Link to="/" className="d-inline-block mb-3">
            <BrandLogo size={36} />
          </Link>
          <h1 className="h4 fw-bold mb-1">
            {isSignUp ? 'Create your SpeakAI account' : 'Sign in to Genzonix SpeakAI'}
          </h1>
          <p className="gs-text-muted mb-0" style={{ fontSize: '0.88rem' }}>
            AWS Cognito & Amplify Gen 2 Integration Boundary
          </p>
        </div>

        {/* Environment Boundary Status */}
        <div
          className="p-3 rounded-3 mb-4"
          style={{
            background: 'var(--gs-bg-elevated)',
            border: '1px solid var(--gs-border-subtle)',
          }}
        >
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="d-inline-flex align-items-center gap-2 fw-semibold" style={{ fontSize: '0.84rem' }}>
              <ShieldCheck size={16} className="text-info" />
              {providerStatus.provider}
            </span>
            <span className={`gs-pill ${providerStatus.configured ? 'gs-pill-success' : 'gs-pill-warning'}`}>
              {providerStatus.configured ? 'Configured' : 'Boundary Ready'}
            </span>
          </div>
          <p className="gs-text-dim mb-0" style={{ fontSize: '0.78rem' }}>
            {providerStatus.configured
              ? 'Cognito User Pool environment variables detected.'
              : `No fake backend auth is active. Set ${providerStatus.missingEnvKeys.join(', ')} to enable live Amplify Gen 2 Hosted UI.`}
          </p>
        </div>

        {notice && (
          <div
            className="p-3 rounded-3 mb-3 d-flex align-items-start gap-2"
            style={{
              background: 'var(--gs-blue-soft)',
              border: '1px solid var(--gs-border-blue)',
              fontSize: '0.82rem',
            }}
          >
            <AlertCircle size={16} className="flex-shrink-0 mt-1 text-info" />
            <span>{notice}</span>
          </div>
        )}

        <div className="d-flex flex-column gap-2 mb-4">
          <button
            type="button"
            className="gs-btn-secondary w-100"
            onClick={() => handleCognitoAction('Cognito Hosted UI')}
          >
            <KeyRound size={16} />
            {isSignUp ? 'Register via Cognito Hosted UI' : 'Continue with Cognito Hosted UI'}
          </button>
          <button
            type="button"
            className="gs-btn-secondary w-100"
            onClick={() => handleCognitoAction('Google Federated SSO')}
          >
            Continue with Google SSO (Cognito)
          </button>
        </div>

        <div className="position-relative text-center my-3">
          <hr style={{ borderColor: 'var(--gs-border-subtle)' }} />
          <span
            className="px-2 gs-text-dim"
            style={{
              background: 'var(--gs-bg-surface)',
              position: 'relative',
              top: '-1.65rem',
              fontSize: '0.76rem',
            }}
          >
            OR EVALUATE FRONTEND
          </span>
        </div>

        <button
          type="button"
          className="gs-btn-primary w-100 mb-3"
          onClick={handleEnterPreview}
        >
          Enter Preview Workspace
          <ArrowRight size={16} />
        </button>

        <div className="text-center gs-text-muted" style={{ fontSize: '0.84rem' }}>
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <Link to="/auth/sign-in" className="text-info fw-semibold">
                Sign in
              </Link>
            </>
          ) : (
            <>
              New to SpeakAI?{' '}
              <Link to="/auth/sign-up" className="text-info fw-semibold">
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
