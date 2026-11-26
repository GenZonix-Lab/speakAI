import { useState } from 'react';
import { GraduationCap, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { CLASSROOM_MODULES } from '../../data/learningData';
import { PageHeader } from '../../components/ui/PageHeader';

export function ClassroomPage() {
  const [selectedId, setSelectedId] = useState(CLASSROOM_MODULES[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const currentModule =
    CLASSROOM_MODULES.find((m) => m.id === selectedId) || CLASSROOM_MODULES[0];
  const currentStep = currentModule.steps[stepIdx] || currentModule.steps[0];

  const handleModuleChange = (id) => {
    setSelectedId(id);
    setStepIdx(0);
    setSelectedOption(null);
  };

  return (
    <div>
      <PageHeader
        title="AI Classroom"
        subtitle="Structured, adaptive lessons with contextual AI tutor guidance."
        badge={<span className="gs-pill gs-pill-violet">{currentModule.level}</span>}
      />

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="gs-card p-3 d-flex flex-column gap-2">
            <div className="gs-text-dim px-2 py-1" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
              ACTIVE UNITS
            </div>
            {CLASSROOM_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleModuleChange(mod.id)}
                className="text-start p-3 rounded-3 border-0"
                style={{
                  background:
                    mod.id === currentModule.id
                      ? 'rgba(124, 58, 237, 0.18)'
                      : 'var(--gs-bg-elevated)',
                  color: 'var(--gs-text-primary)',
                  outline:
                    mod.id === currentModule.id
                      ? '1px solid var(--gs-border-accent)'
                      : '1px solid var(--gs-border-subtle)',
                  cursor: 'pointer',
                }}
              >
                <div className="gs-text-dim mb-1" style={{ fontSize: '0.74rem' }}>
                  {mod.unit}
                </div>
                <div className="fw-semibold mb-2" style={{ fontSize: '0.92rem' }}>
                  {mod.title}
                </div>
                <div className="d-flex justify-content-between gs-text-muted" style={{ fontSize: '0.76rem' }}>
                  <span>{mod.duration}</span>
                  <span>{mod.progress}% complete</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="col-lg-8">
          <div className="gs-card p-4 mb-4">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="gs-pill gs-pill-blue">
                <GraduationCap size={14} />
                Step {stepIdx + 1} of {currentModule.steps.length}
              </span>
              <span className="gs-text-dim" style={{ fontSize: '0.8rem' }}>
                {currentModule.unit}
              </span>
            </div>

            <h2 className="h4 fw-bold mb-3">{currentStep.title}</h2>

            {currentStep.explanation && (
              <>
                <p className="gs-text-secondary mb-3">{currentStep.explanation}</p>
                <div
                  className="p-3 rounded-3 mb-4"
                  style={{
                    background: 'var(--gs-bg-elevated)',
                    borderLeft: '3px solid var(--gs-violet-500)',
                  }}
                >
                  <div className="fw-semibold mb-1">{currentStep.example}</div>
                  <div className="gs-text-muted" style={{ fontSize: '0.85rem' }}>
                    {currentStep.translation}
                  </div>
                </div>
              </>
            )}

            {currentStep.question && (
              <div className="mb-4">
                <p className="fw-medium mb-3">{currentStep.question}</p>
                <div className="d-flex flex-column gap-2">
                  {currentStep.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentStep.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(idx)}
                        className="p-3 rounded-3 text-start border-0 d-flex align-items-center justify-content-between"
                        style={{
                          background: isPicked
                            ? isCorrect
                              ? 'var(--gs-success-soft)'
                              : 'var(--gs-danger-soft)'
                            : 'var(--gs-bg-elevated)',
                          color: 'var(--gs-text-primary)',
                          outline: '1px solid var(--gs-border-subtle)',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{opt}</span>
                        {isPicked && isCorrect && <CheckCircle2 size={17} className="text-success" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="d-flex justify-content-between align-items-center pt-3 border-top" style={{ borderColor: 'var(--gs-border-subtle)' }}>
              <button
                type="button"
                className="gs-btn-secondary"
                disabled={stepIdx === 0}
                onClick={() => {
                  setStepIdx((i) => Math.max(0, i - 1));
                  setSelectedOption(null);
                }}
              >
                Previous
              </button>
              <button
                type="button"
                className="gs-btn-primary"
                disabled={stepIdx >= currentModule.steps.length - 1}
                onClick={() => {
                  setStepIdx((i) => Math.min(currentModule.steps.length - 1, i + 1));
                  setSelectedOption(null);
                }}
              >
                Next Step
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div
            className="gs-card p-3 d-flex align-items-start gap-3"
            style={{ background: 'var(--gs-violet-soft)', borderColor: 'var(--gs-border-accent)' }}
          >
            <Sparkles size={18} className="text-info flex-shrink-0 mt-1" />
            <div style={{ fontSize: '0.88rem' }}>
              <strong>AI Tutor Note:</strong> {currentModule.tutorNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
