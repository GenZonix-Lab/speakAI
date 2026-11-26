import { useState } from 'react';
import { Play, Square, FileText, CheckCircle2 } from 'lucide-react';
import { LISTENING_EXERCISES } from '../../data/learningData';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Waveform } from '../../components/ui/Waveform';

export function ListeningPage() {
  const { activeLanguage } = useApp();
  const [selectedId, setSelectedId] = useState(LISTENING_EXERCISES[0].id);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [answerIdx, setAnswerIdx] = useState(null);

  const exercise =
    LISTENING_EXERCISES.find((e) => e.id === selectedId) || LISTENING_EXERCISES[0];

  const togglePlay = () => {
    if (!('speechSynthesis' in window)) {
      setPlaying((p) => !p);
      return;
    }
    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
    } else {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(exercise.transcript);
      utter.lang = activeLanguage.speechLocale || 'es-ES';
      utter.rate = speed;
      utter.onend = () => setPlaying(false);
      setPlaying(true);
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div>
      <PageHeader
        title="Listening Lab"
        subtitle="Train comprehension across regional accents and natural speaking speeds."
        badge={<span className="gs-pill gs-pill-blue">{exercise.level} · {exercise.accent}</span>}
      />

      <div className="d-flex flex-wrap gap-2 mb-4">
        {LISTENING_EXERCISES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => {
              setSelectedId(ex.id);
              setPlaying(false);
              setAnswerIdx(null);
            }}
            className={ex.id === exercise.id ? 'gs-btn-primary' : 'gs-btn-secondary'}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="gs-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-bold mb-0">{exercise.title}</h2>
              <span className="gs-text-dim gs-mono" style={{ fontSize: '0.82rem' }}>
                0:{exercise.durationSec}
              </span>
            </div>

            <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--gs-bg-elevated)' }}>
              <Waveform state={playing ? 'speaking' : 'idle'} bars={24} height={44} />
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
              <div className="d-flex align-items-center gap-2">
                <button type="button" className="gs-btn-primary" onClick={togglePlay}>
                  {playing ? <Square size={15} /> : <Play size={15} />}
                  {playing ? 'Stop Audio' : 'Play Clip'}
                </button>
                {[0.75, 1, 1.25].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSpeed(r)}
                    className={speed === r ? 'gs-pill gs-pill-violet border-0' : 'gs-pill gs-pill-neutral border-0'}
                    style={{ cursor: 'pointer' }}
                  >
                    {r}x
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="gs-btn-secondary py-1 px-3"
                onClick={() => setShowTranscript((s) => !s)}
              >
                <FileText size={15} />
                {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
              </button>
            </div>

            {showTranscript && (
              <div className="p-3 rounded-3 mt-3" style={{ background: 'var(--gs-bg-elevated)', fontSize: '0.9rem' }}>
                {exercise.transcript}
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="gs-card p-4 h-100">
            <h2 className="h5 fw-bold mb-3">Comprehension Check</h2>
            <p className="fw-medium mb-3">{exercise.question}</p>
            <div className="d-flex flex-column gap-2">
              {exercise.options.map((opt, idx) => {
                const picked = answerIdx === idx;
                const correct = idx === exercise.correctIndex;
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
                    <span style={{ fontSize: '0.88rem' }}>{opt}</span>
                    {picked && correct && <CheckCircle2 size={16} className="text-success flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
