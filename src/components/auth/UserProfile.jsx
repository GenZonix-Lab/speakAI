import { ShieldCheck, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function UserProfile({ compact = false }) {
  const { user, signOutUser } = useAuth();

  if (!user) return null;

  if (compact) {
    return (
      <div className="d-flex align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2 min-w-0">
          {user.picture ? (
            <img
              src={user.picture}
              alt={user.name}
              width={34}
              height={34}
              className="rounded-circle flex-shrink-0"
              style={{ objectFit: 'cover' }}
              referrerPolicy="no-referrer"
            />
          ) : (
            <div
              className="d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'var(--gs-grad-brand)',
                fontSize: '0.8rem',
              }}
            >
              {user.initials}
            </div>
          )}
          <div className="min-w-0">
            <div className="text-truncate fw-semibold" style={{ fontSize: '0.84rem' }}>
              {user.name}
            </div>
            <div className="text-truncate gs-text-dim" style={{ fontSize: '0.72rem' }}>
              {user.email}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={signOutUser}
          className="gs-btn-ghost p-1"
          title="Sign out"
          aria-label="Sign out"
        >
          <LogOut size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="gs-card p-4">
      <div className="d-flex align-items-center gap-3 mb-3">
        {user.picture ? (
          <img
            src={user.picture}
            alt={user.name}
            width={48}
            height={48}
            className="rounded-circle"
            style={{ objectFit: 'cover' }}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div
            className="d-flex align-items-center justify-content-center fw-bold"
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'var(--gs-grad-brand)',
            }}
          >
            {user.initials}
          </div>
        )}
        <div className="min-w-0">
          <div className="fw-bold text-truncate">{user.name}</div>
          <div className="gs-text-muted text-truncate" style={{ fontSize: '0.84rem' }}>
            {user.email}
          </div>
        </div>
      </div>

      <div
        className="p-3 rounded-3 mb-3"
        style={{ background: 'var(--gs-bg-elevated)', fontSize: '0.8rem' }}
      >
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="gs-text-dim d-inline-flex align-items-center gap-1">
            <ShieldCheck size={14} className="text-info" /> Identity Provider
          </span>
          <span className="gs-pill gs-pill-success">Google · Cognito</span>
        </div>
        <div className="d-flex align-items-center justify-content-between">
          <span className="gs-text-dim">Cognito Sub</span>
          <span className="gs-mono text-truncate" style={{ maxWidth: 180 }}>
            {user.sub}
          </span>
        </div>
      </div>

      <button type="button" onClick={signOutUser} className="gs-btn-secondary w-100">
        <LogOut size={15} />
        Sign Out
      </button>
    </div>
  );
}
