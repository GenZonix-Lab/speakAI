import { useState } from 'react';
import { Volume2, RotateCw, Search, CheckCircle2 } from 'lucide-react';
import { VOCABULARY_CARDS } from '../../data/learningData';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';

export function VocabularyPage() {
  const { activeLanguage } = useApp();
  const [cards, setCards] = useState(VOCABULARY_CARDS);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [flippedIds, setFlippedIds] = useState({});

  const filtered = cards.filter((c) => {
    const matchesMastery = filter === 'All' || c.mastery === filter;
    const matchesQuery =
      c.term.toLowerCase().includes(query.toLowerCase()) ||
      c.translation.toLowerCase().includes(query.toLowerCase());
    return matchesMastery && matchesQuery;
  });

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const markMastered = (id) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, mastery: 'Mastered' } : c))
    );
  };

  const speakTerm = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = activeLanguage.speechLocale || 'es-ES';
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div>
      <PageHeader
        title="Vocabulary Builder"
        subtitle="Spaced-repetition decks tailored to your career and daily fluency."
        badge={<span className="gs-pill gs-pill-blue">{cards.length} Active Terms</span>}
      />

      <div className="gs-card p-3 mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div className="d-flex flex-wrap gap-2">
          {['All', 'New', 'Learning', 'Mastered'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={filter === tab ? 'gs-btn-primary py-1 px-3' : 'gs-btn-secondary py-1 px-3'}
              style={{ fontSize: '0.84rem' }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="position-relative" style={{ minWidth: 240 }}>
          <Search
            size={15}
            className="position-absolute gs-text-dim"
            style={{ left: 12, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="search"
            className="gs-input ps-5 py-1"
            placeholder="Search vocabulary..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-4">
        {filtered.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          const badgeClass =
            card.mastery === 'Mastered'
              ? 'gs-pill-success'
              : card.mastery === 'Learning'
                ? 'gs-pill-blue'
                : 'gs-pill-violet';

          return (
            <div key={card.id} className="col-md-6 col-xl-4">
              <div className="gs-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="gs-text-dim" style={{ fontSize: '0.76rem' }}>
                      {card.category}
                    </span>
                    <span className={`gs-pill ${badgeClass}`}>{card.mastery}</span>
                  </div>

                  {!isFlipped ? (
                    <div className="py-2">
                      <h2 className="h4 fw-bold mb-1">{card.term}</h2>
                      <div className="gs-text-dim gs-mono mb-3" style={{ fontSize: '0.82rem' }}>
                        {card.phonetic}
                      </div>
                    </div>
                  ) : (
                    <div className="py-2">
                      <div className="gs-text-info fw-semibold mb-1">{card.translation}</div>
                      <p className="gs-text-muted mb-0" style={{ fontSize: '0.86rem' }}>
                        “{card.example}”
                      </p>
                    </div>
                  )}
                </div>

                <div className="d-flex align-items-center justify-content-between gap-2 pt-3 mt-3 border-top" style={{ borderColor: 'var(--gs-border-subtle)' }}>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="gs-btn-ghost px-2"
                      onClick={() => speakTerm(card.term)}
                      aria-label={`Listen to ${card.term}`}
                    >
                      <Volume2 size={16} />
                    </button>
                    <button
                      type="button"
                      className="gs-btn-secondary py-1 px-2"
                      style={{ fontSize: '0.78rem' }}
                      onClick={() => toggleFlip(card.id)}
                    >
                      <RotateCw size={14} />
                      {isFlipped ? 'Term' : 'Reveal'}
                    </button>
                  </div>
                  {card.mastery !== 'Mastered' && (
                    <button
                      type="button"
                      className="gs-btn-ghost text-success px-2"
                      style={{ fontSize: '0.78rem' }}
                      onClick={() => markMastered(card.id)}
                    >
                      <CheckCircle2 size={15} />
                      Mark Mastered
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
