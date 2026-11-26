import { Award, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import {
  SKILL_BREAKDOWN,
  MONTHLY_STUDY_TREND,
  MILESTONES,
} from '../../data/analyticsAndSettingsData';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';

export function AnalyticsPage() {
  const { activeLanguage, proficiencyLevel, streakDays } = useApp();
  const maxHours = Math.max(...MONTHLY_STUDY_TREND.map((w) => w.hours), 1);

  return (
    <div>
      <PageHeader
        title="Progress Analytics"
        subtitle={`Skill mastery, CEFR trajectory, and study consistency for ${activeLanguage.name}.`}
        badge={<span className="gs-pill gs-pill-success">{proficiencyLevel} · {streakDays}d streak</span>}
      />

      <div className="row g-4 mb-4">
        <div className="col-lg-7">
          <div className="gs-card p-4 h-100">
            <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
              <TrendingUp size={18} className="text-info" />
              6-Skill Proficiency Breakdown
            </h2>
            <div className="d-flex flex-column gap-3">
              {SKILL_BREAKDOWN.map((item) => (
                <div key={item.skill}>
                  <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.86rem' }}>
                    <span className="fw-medium">{item.skill}</span>
                    <span>
                      <strong className="me-2">{item.score}%</strong>
                      <span className="gs-pill gs-pill-success">{item.delta}</span>
                    </span>
                  </div>
                  <div className="rounded-pill overflow-hidden" style={{ height: 8, background: 'rgba(255,255,255,0.07)' }}>
                    <div
                      style={{
                        width: `${item.score}%`,
                        height: '100%',
                        background: item.color,
                        borderRadius: '999px',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="gs-card p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <h2 className="h5 fw-bold mb-1 d-flex align-items-center gap-2">
                <Clock size={18} className="text-info" />
                Monthly Study Hours
              </h2>
              <p className="gs-text-muted mb-4" style={{ fontSize: '0.84rem' }}>
                16.5 hours logged over the past 4 weeks
              </p>
            </div>
            <div className="d-flex align-items-end justify-content-between gap-3" style={{ height: 190 }}>
              {MONTHLY_STUDY_TREND.map((wk) => (
                <div key={wk.label} className="flex-grow-1 d-flex flex-column align-items-center gap-2 h-100 justify-content-end">
                  <span className="gs-text-dim" style={{ fontSize: '0.76rem' }}>{wk.hours}h</span>
                  <div
                    className="w-100"
                    style={{
                      maxWidth: 42,
                      height: `${Math.round((wk.hours / maxHours) * 75)}%`,
                      background: 'var(--gs-grad-brand)',
                      borderRadius: '8px 8px 4px 4px',
                    }}
                  />
                  <span className="fw-medium gs-text-muted" style={{ fontSize: '0.8rem' }}>{wk.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="gs-card p-4">
        <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
          <Award size={18} className="text-warning" />
          Learning Milestones
        </h2>
        <div className="row g-3">
          {MILESTONES.map((m) => (
            <div key={m.id} className="col-md-6 col-xl-3">
              <div
                className="p-3 rounded-3 h-100"
                style={{
                  background: 'var(--gs-bg-elevated)',
                  border: `1px solid ${m.achieved ? 'var(--gs-border-accent)' : 'var(--gs-border-subtle)'}`,
                }}
              >
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <CheckCircle2 size={18} className={m.achieved ? 'text-success' : 'gs-text-dim'} />
                  <span className={`gs-pill ${m.achieved ? 'gs-pill-success' : 'gs-pill-neutral'}`}>
                    {m.date}
                  </span>
                </div>
                <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{m.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
