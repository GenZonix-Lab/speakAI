import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div
        className="min-vh-100 d-flex flex-column align-items-center justify-content-center gap-3"
        style={{ background: 'var(--gs-bg-base)' }}
      >
        <div className="spinner-border text-primary" role="status" aria-label="Verifying session" />
        <div className="gs-text-muted" style={{ fontSize: '0.9rem' }}>
          Verifying Cognito session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/sign-in" state={{ from: location }} replace />;
  }

  return children;
}
