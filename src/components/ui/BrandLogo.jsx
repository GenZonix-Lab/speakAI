export function BrandLogo({ collapsed = false, size = 34 }) {
  return (
    <div className="d-inline-flex align-items-center gap-2 user-select-none">
      <div
        className="d-flex align-items-center justify-content-center flex-shrink-0"
        style={{
          width: size,
          height: size,
          borderRadius: '10px',
          background: 'var(--gs-grad-brand)',
          boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)',
        }}
      >
        <svg
          width={Math.round(size * 0.58)}
          height={Math.round(size * 0.58)}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 12v-1a8 8 0 0 1 16 0v1"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="3" y="12" width="4" height="7" rx="2" fill="#ffffff" />
          <rect x="17" y="12" width="4" height="7" rx="2" fill="#ffffff" />
          <path
            d="M9.5 14.5c1 1.5 4 1.5 5 0"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!collapsed && (
        <div className="d-flex flex-column lh-1">
          <span
            className="gs-display fw-bold"
            style={{ fontSize: '1.02rem', letterSpacing: '-0.02em' }}
          >
            Genzonix <span className="gs-text-gradient">SpeakAI</span>
          </span>
          <span style={{ fontSize: '0.67rem', color: 'var(--gs-text-muted)', marginTop: 2 }}>
            Speak confidently. Connect globally.
          </span>
        </div>
      )}
    </div>
  );
}
