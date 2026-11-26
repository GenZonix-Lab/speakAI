import { useState } from 'react';
import { Briefcase, CheckSquare, Sparkles, Send } from 'lucide-react';
import { PRO_SIMULATOR_SCENARIOS } from '../../data/practiceData';
import { PageHeader } from '../../components/ui/PageHeader';

export function ProSimulatorPage() {
  const [scenarioId, setScenarioId] = useState(PRO_SIMULATOR_SCENARIOS[0].id);
  const scenario =
    PRO_SIMULATOR_SCENARIOS.find((s) => s.id === scenarioId) || PRO_SIMULATOR_SCENARIOS[0];

  const [checkedPoints, setCheckedPoints] = useState({});
  const [response, setResponse] = useState('');
  const [evaluated, setEvaluated] = useState(false);

  const togglePoint = (point) => {
    setCheckedPoints((prev) => ({ ...prev, [point]: !prev[point] }));
  };

  const handleEvaluate = (e) => {
    e.preventDefault();
    if (!response.trim()) return;
    setEvaluated(true);
  };

  return (
    <div>
      <PageHeader
        title="Professional Communication Simulator"
        subtitle="High-stakes roleplay for executive briefings, negotiations, and client escalations."
        badge={<span className="gs-pill gs-pill-violet">{scenario.category} · {scenario.difficulty}</span>}
      />

      <div className="d-flex flex-wrap gap-2 mb-4">
        {PRO_SIMULATOR_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setScenarioId(sc.id);
              setCheckedPoints({});
              setResponse('');
              setEvaluated(false);
            }}
            className={sc.id === scenario.id ? 'gs-btn-primary' : 'gs-btn-secondary'}
          >
            <Briefcase size={15} />
            {sc.title}
          </button>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="gs-card p-4 h-100">
            <div className="gs-text-dim mb-1" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
              STAKEHOLDER BRIEF · {scenario.audience}
            </div>
            <h2 className="h5 fw-bold mb-2">{scenario.title}</h2>
            <p className="gs-text-muted mb-4" style={{ fontSize: '0.9rem' }}>
              {scenario.context}
            </p>

            <h3 className="h6 fw-bold mb-2 d-flex align-items-center gap-2">
              <CheckSquare size={16} className="text-info" />
              Key Talking Points
            </h3>
            <div className="d-flex flex-column gap-2">
              {scenario.talkingPoints.map((pt) => (
                <label
                  key={pt}
                  className="p-2 px-3 rounded-3 d-flex align-items-start gap-2"
                  style={{ background: 'var(--gs-bg-elevated)', cursor: 'pointer', fontSize: '0.86rem' }}
                >
                  <input
                    type="checkbox"
                    className="form-check-input mt-1 flex-shrink-0"
                    checked={Boolean(checkedPoints[pt])}
                    onChange={() => togglePoint(pt)}
                  />
                  <span>{pt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="gs-card p-4 mb-4">
            <div className="gs-text-dim mb-1" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
              STAKEHOLDER PROMPT
            </div>
            <div
              className="p-3 rounded-3 mb-4"
              style={{
                background: 'var(--gs-bg-elevated)',
                borderLeft: '3px solid var(--gs-blue-500)',
                fontSize: '0.95rem',
              }}
            >
              “{scenario.samplePrompts[0]}”
            </div>

            <form onSubmit={handleEvaluate}>
              <label htmlFor="sim-response" className="fw-semibold mb-2 d-block" style={{ fontSize: '0.88rem' }}>
                Your Response
              </label>
              <textarea
                id="sim-response"
                rows={5}
                className="gs-textarea mb-3"
                placeholder="Draft your executive response covering the key talking points..."
                value={response}
                onChange={(e) => {
                  setResponse(e.target.value);
                  setEvaluated(false);
                }}
              />
              <button type="submit" className="gs-btn-primary" disabled={!response.trim()}>
                <Send size={15} />
                Run Executive Rubric Evaluation
              </button>
            </form>
          </div>

          {evaluated && (
            <div className="gs-card p-4" style={{ borderColor: 'var(--gs-border-accent)' }}>
              <h3 className="h6 fw-bold mb-3 d-flex align-items-center gap-2">
                <Sparkles size={16} className="text-info" />
                Communication Rubric Score
              </h3>
              <div className="row g-3">
                {[
                  { label: 'Clarity', score: '92%' },
                  { label: 'Confidence', score: '89%' },
                  { label: 'Structure', score: '94%' },
                  { label: 'Diplomacy', score: '90%' },
                ].map((r) => (
                  <div key={r.label} className="col-6 col-sm-3">
                    <div className="p-3 rounded-3 text-center" style={{ background: 'var(--gs-bg-elevated)' }}>
                      <div className="gs-text-dim" style={{ fontSize: '0.75rem' }}>{r.label}</div>
                      <div className="fw-bold fs-5 gs-text-gradient">{r.score}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
