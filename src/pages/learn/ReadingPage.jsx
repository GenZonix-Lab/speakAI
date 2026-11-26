import { useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { READING_ARTICLES } from '../../data/learningData';
import { PageHeader } from '../../components/ui/PageHeader';

export function ReadingPage() {
  const article = READING_ARTICLES[0];
  const [selectedGlossary, setSelectedGlossary] = useState(article.glossary[0]);
  const [answerIdx, setAnswerIdx] = useState(null);

  return (
    <div>
      <PageHeader
        title="Reading Studio"
        subtitle="Graded articles with contextual glossary highlights and comprehension checks."
        badge={<span className="gs-pill gs-pill-violet">{article.level} · {article.readTime}</span>}
      />

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="gs-card p-4">
            <h2 className="h4 fw-bold mb-3">{article.title}</h2>
            {article.paragraphs.map((p, i) => (
              <p key={i} className="gs-text-secondary mb-3" style={{ fontSize: '1rem', lineHeight: 1.75 }}>
                {p}
              </p>
            ))}

            <div className="pt-3 mt-4 border-top" style={{ borderColor: 'var(--gs-border-subtle)' }}>
              <h3 className="h6 fw-bold mb-3">Comprehension Check</h3>
              <p className="mb-3 fw-medium">{article.question}</p>
              <div className="d-flex flex-column gap-2">
                {article.options.map((opt, idx) => {
                  const picked = answerIdx === idx;
                  const correct = idx === article.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswerIdx(idx)}
                      className="p-3 rounded-3 text-start border-0 d-flex justify-content-between align-items-center"
                      style={{
                        background: picked
                          ? correct
                            ? 'var(--gs-success-soft)'
                            : 'var(--gs-danger-soft)'
                          : 'var(--gs-bg-elevated)',
                        color: 'var(--gs-text-primary)',
                        outline: '1px solid var(--gs-border-subtle)',
                        cursor: 'pointer',
                      }}
                    >
                      <span>{opt}</span>
                      {picked && correct && <CheckCircle2 size={16} className="text-success" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="gs-card p-4">
            <h3 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
              <BookOpen size={18} />
              Key Vocabulary
            </h3>
            <div className="d-flex flex-wrap gap-2 mb-3">
              {article.glossary.map((g) => (
                <button
                  key={g.word}
                  type="button"
                  onClick={() => setSelectedGlossary(g)}
                  className={
                    selectedGlossary.word === g.word
                      ? 'gs-pill gs-pill-violet border-0'
                      : 'gs-pill gs-pill-neutral border-0'
                  }
                  style={{ cursor: 'pointer' }}
                >
                  {g.word}
                </button>
              ))}
            </div>
            <div className="p-3 rounded-3" style={{ background: 'var(--gs-bg-elevated)' }}>
              <div className="fw-bold mb-1">{selectedGlossary.word}</div>
              <div className="gs-text-muted" style={{ fontSize: '0.88rem' }}>
                {selectedGlossary.meaning}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
