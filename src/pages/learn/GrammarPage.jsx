import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../../data/learningData';
import { PageHeader } from '../../components/ui/PageHeader';

export function GrammarPage() {
  const [topicId, setTopicId] = useState(GRAMMAR_TOPICS[0].id);
  const [picked, setPicked] = useState(null);

  const topic = GRAMMAR_TOPICS.find((t) => t.id === topicId) || GRAMMAR_TOPICS[0];

  const handleSelectTopic = (id) => {
    setTopicId(id);
    setPicked(null);
  };

  return (
    <div>
      <PageHeader
        title="Grammar Studio"
        subtitle="High-leverage grammar patterns with instant diagnostic checks."
        badge={<span className="gs-pill gs-pill-violet">{topic.level}</span>}
      />

      <div className="d-flex flex-wrap gap-2 mb-4">
        {GRAMMAR_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => handleSelectTopic(t.id)}
            className={t.id === topic.id ? 'gs-btn-primary' : 'gs-btn-secondary'}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="gs-card p-4 h-100">
            <h2 className="h5 fw-bold mb-2">{topic.title}</h2>
            <p className="gs-text-muted mb-4" style={{ fontSize: '0.9rem' }}>
              {topic.summary}
            </p>
            <div className="d-flex flex-column gap-3">
              {topic.rules.map((r) => (
                <div
                  key={r.label}
                  className="p-3 rounded-3"
                  style={{ background: 'var(--gs-bg-elevated)', border: '1px solid var(--gs-border-subtle)' }}
                >
                  <div className="gs-pill gs-pill-blue mb-2">{r.label}</div>
                  <div className="fw-semibold mb-1">{r.example}</div>
                  <div className="gs-text-dim" style={{ fontSize: '0.82rem' }}>{r.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="gs-card p-4 h-100">
            <h2 className="h5 fw-bold mb-3">Quick Diagnostic</h2>
            <p className="mb-3 fw-medium">{topic.quiz.prompt}</p>
            <div className="d-flex flex-column gap-2 mb-3">
              {topic.quiz.options.map((opt, idx) => {
                const isSelected = picked === idx;
                const isCorrect = idx === topic.quiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPicked(idx)}
                    className="p-3 rounded-3 text-start border-0 d-flex justify-content-between align-items-center"
                    style={{
                      background: isSelected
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
                    {isSelected &&
                      (isCorrect ? (
                        <CheckCircle2 size={17} className="text-success" />
                      ) : (
                        <XCircle size={17} className="text-danger" />
                      ))}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div
                className="p-3 rounded-3"
                style={{ background: 'var(--gs-blue-soft)', fontSize: '0.85rem' }}
              >
                {topic.quiz.explanation}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
