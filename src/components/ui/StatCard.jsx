export function StatCard({ icon: Icon, label, value, subtext, accent = 'violet', trend }) {
  const accentMap = {
    violet: { bg: 'var(--gs-violet-soft)', color: '#c4b5fd' },
    blue: { bg: 'var(--gs-blue-soft)', color: '#93c5fd' },
    success: { bg: 'var(--gs-success-soft)', color: '#6ee7b7' },
    warning: { bg: 'var(--gs-warning-soft)', color: '#fcd34d' },
  };
  const palette = accentMap[accent] || accentMap.violet;

  return (
    <div className="gs-card p-3 p-lg-4 h-100 d-flex flex-column justify-content-between">
      <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
        <div
          className="d-flex align-items-center justify-content-center"
          style={{
            width: 40,
            height: 40,
            borderRadius: '11px',
            background: palette.bg,
            color: palette.color,
          }}
        >
          {Icon && <Icon size={20} />}
        </div>
        {trend && <span className="gs-pill gs-pill-success">{trend}</span>}
      </div>
      <div>
        <div className="gs-text-muted mb-1" style={{ fontSize: '0.82rem', fontWeight: 500 }}>
          {label}
        </div>
        <div className="gs-display fw-bold" style={{ fontSize: '1.55rem', lineHeight: 1.15 }}>
          {value}
        </div>
        {subtext && (
          <div className="gs-text-dim mt-1" style={{ fontSize: '0.78rem' }}>
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
}
