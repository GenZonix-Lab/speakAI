export function PageHeader({ title, subtitle, badge, actions }) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
          <h1 className="h3 mb-0 fw-bold">{title}</h1>
          {badge}
        </div>
        {subtitle && (
          <p className="mb-0 gs-text-muted" style={{ fontSize: '0.94rem' }}>
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="d-flex align-items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}
