import { CheckCircle2, CreditCard } from 'lucide-react';
import { SUBSCRIPTION_PLANS, USAGE_METRICS } from '../../data/analyticsAndSettingsData';
import { PageHeader } from '../../components/ui/PageHeader';

export function SubscriptionPage() {
  return (
    <div>
      <PageHeader
        title="Subscription & Usage"
        subtitle="Monitor monthly AI conversation minutes, phoneme checks, and plan entitlements."
        badge={<span className="gs-pill gs-pill-violet">SpeakAI Pro</span>}
      />

      {/* Usage Meters */}
      <div className="gs-card p-4 mb-4">
        <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
          <CreditCard size={18} className="text-info" />
          Current Billing Cycle Usage
        </h2>
        <div className="row g-4">
          {USAGE_METRICS.map((m) => {
            const pct = Math.round((m.used / m.limit) * 100);
            return (
              <div key={m.label} className="col-md-4">
                <div className="p-3 rounded-3" style={{ background: 'var(--gs-bg-elevated)' }}>
                  <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.85rem' }}>
                    <span className="fw-medium">{m.label}</span>
                    <span className="gs-text-dim">{pct}%</span>
                  </div>
                  <div className="fw-bold mb-2">
                    {m.used} / {m.limit} {m.unit}
                  </div>
                  <div className="rounded-pill overflow-hidden" style={{ height: 7, background: 'rgba(255,255,255,0.08)' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'var(--gs-grad-brand)' }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Plans */}
      <div className="row g-4">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <div key={plan.id} className="col-md-6 col-lg-4">
            <div
              className="gs-card p-4 h-100 d-flex flex-column justify-content-between"
              style={plan.current ? { borderColor: 'var(--gs-border-accent)' } : undefined}
            >
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h3 className="h5 fw-bold mb-0">{plan.name}</h3>
                  {plan.current && <span className="gs-pill gs-pill-violet">Current</span>}
                </div>
                <div className="mb-3">
                  <span className="h2 fw-bold">{plan.price}</span>
                  <span className="gs-text-dim">{plan.period}</span>
                </div>
                <p className="gs-text-muted mb-3" style={{ fontSize: '0.86rem' }}>
                  {plan.description}
                </p>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                  {plan.features.map((f) => (
                    <li key={f} className="d-flex align-items-start gap-2" style={{ fontSize: '0.85rem' }}>
                      <CheckCircle2 size={15} className="text-info flex-shrink-0 mt-1" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                disabled={plan.current}
                className={plan.current ? 'gs-btn-secondary w-100' : 'gs-btn-primary w-100'}
              >
                {plan.current ? 'Active Plan' : `Switch to ${plan.name}`}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
