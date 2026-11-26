import { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { WRITING_PROMPTS } from '../../data/learningData';
import { PageHeader } from '../../components/ui/PageHeader';

export function WritingPage() {
  const [promptId, setPromptId] = useState(WRITING_PROMPTS[0].id);
  const prompt = WRITING_PROMPTS.find((p) => p.id === promptId) || WRITING_PROMPTS[0];
  const [draft, setDraft] = useState(prompt.starterText);
  const [reviewed, setReviewed] = useState(false);

  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  const handleSelectPrompt = (id) => {
    const next = WRITING_PROMPTS.find((p) => p.id === id) || WRITING_PROMPTS[0];
    setPromptId(id);
    setDraft(next.starterText);
    setReviewed(false);
  };

  return (
    <div>
      <PageHeader
        title="Writing Studio"
        subtitle="Draft real emails and updates with instant AI clarity, tone, and grammar coaching."
        badge={<span className="gs-pill gs-pill-blue">{prompt.level}</span>}
      />

      <div className="d-flex flex-wrap gap-2 mb-4">
        {WRITING_PROMPTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelectPrompt(p.id)}
            className={p.id === prompt.id ? 'gs-btn-primary' : 'gs-btn-secondary'}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="gs-card p-4">
            <h2 className="h5 fw-bold mb-1">{prompt.title}</h2>
            <p className="gs-text-muted mb-3" style={{ fontSize: '0.88rem' }}>
              {prompt.goal}
            </p>
            <textarea
              rows={7}
              className="gs-textarea mb-3"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setReviewed(false);
              }}
              aria-label="Writing draft editor"
            />
            <div className="d-flex justify-content-between align-items-center">
              <span className="gs-text-dim" style={{ fontSize: '0.82rem' }}>
                {wordCount} words · {draft.length} characters
              </span>
              <button
                type="button"
                className="gs-btn-primary"
                onClick={() => setReviewed(true)}
                disabled={!draft.trim()}
              >
                <Sparkles size={15} />
                Analyze Draft
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="gs-card p-4 h-100">
            <h2 className="h5 fw-bold mb-3">AI Writing Feedback</h2>
            {!reviewed ? (
              <p className="gs-text-muted" style={{ fontSize: '0.88rem' }}>
                Edit the prompt or write your own response, then click <strong>Analyze Draft</strong> to inspect tone, clarity, and grammar suggestions.
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                <div className="d-flex gap-2">
                  <span className="gs-pill gs-pill-success">Clarity: 93%</span>
                  <span className="gs-pill gs-pill-violet">Tone: Executive Polite</span>
                </div>
                <div className="p-3 rounded-3 d-flex align-items-start gap-2" style={{ background: 'var(--gs-bg-elevated)', fontSize: '0.86rem' }}>
                  <CheckCircle2 size={16} className="text-success flex-shrink-0 mt-1" />
                  <span>
                    Strong opening and clear call-to-action. Consider replacing “como comentamos” with “tal como conversamos” for extra warmth.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
