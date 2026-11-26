import { Link } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';

export function AuthLayout({ title, subtitle, children }) {
  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-between p-3 p-md-4"
      style={{
        background: 'var(--gs-bg-base)',
        backgroundImage: 'var(--gs-grad-glow)',
      }}
    >
      <div className="container d-flex justify-content-between align-items-center pt-2">
        <Link to="/" aria-label="Genzonix SpeakAI Home">
          <BrandLogo size={34} />
        </Link>
        <Link to="/" className="gs-btn-ghost" style={{ fontSize: '0.84rem' }}>
          Back to Home
        </Link>
      </div>

      <main className="d-flex align-items-center justify-content-center my-4">
        <div
          className="gs-card-glass p-4 p-md-5 w-100"
          style={{ maxWidth: 460, boxShadow: 'var(--gs-shadow-glow)' }}
        >
          <div className="text-center mb-4">
            <div
              className="gs-display fw-bold text-uppercase mb-1"
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                color: '#c4b5fd',
              }}
            >
              GENZONIX SPEAKAI
            </div>
            <div className="gs-text-dim mb-3" style={{ fontSize: '0.82rem' }}>
              Speak confidently. Connect globally.
            </div>
            <h1 className="h3 fw-bold mb-1">{title}</h1>
            {subtitle && (
              <p className="gs-text-muted mb-0" style={{ fontSize: '0.92rem' }}>
                {subtitle}
              </p>
            )}
          </div>

          {children}

          <div
            className="text-center gs-text-dim mt-4 pt-3 border-top"
            style={{ borderColor: 'var(--gs-border-subtle)', fontSize: '0.78rem' }}
          >
            By continuing, you agree to Genzonix SpeakAI{' '}
            <a href="#terms" className="text-info text-decoration-underline">
              Terms
            </a>{' '}
            and{' '}
            <a href="#privacy" className="text-info text-decoration-underline">
              Privacy
            </a>
            .
          </div>
        </div>
      </main>

      <footer className="text-center gs-text-dim pb-2" style={{ fontSize: '0.78rem' }}>
        Secured with AWS Cognito OAuth 2.0 (PKCE) · Region ap-south-1
      </footer>
    </div>
  );
}
