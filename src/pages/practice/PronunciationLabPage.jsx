import { useState } from 'react';
import {
  Volume2,
  Mic,
  Square,
  Play,
  Info,
  History,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { PRONUNCIATION_DRILLS, INITIAL_PRACTICE_HISTORY } from '../../data/practiceData';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Waveform } from '../../components/ui/Waveform';

export function PronunciationLabPage() {
  const { activeLanguage } = useApp();
  const [mode, setMode] = useState('words'); // 'words' | 'sentences'
  const drills = PRONUNCIATION_DRILLS[mode];
  const [selectedId, setSelectedId] = useState(drills[0].id);
  const [recordingState, setRecordingState] = useState('idle'); // idle | recording | playback
  const [hasRecording, setHasRecording] = useState(false);
  const [history, setHistory] = useState(INITIAL_PRACTICE_HISTORY);
  const [lastResult, setLastResult] = useState(null);

  const currentDrill = drills.find((d) => d.id === selectedId) || drills[0];

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setSelectedId(PRONUNCIATION_DRILLS[nextMode][0].id);
    setHasRecording(false);
    setLastResult(null);
  };

  const playReferenceAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(currentDrill.text);
      utter.lang = activeLanguage.speechLocale || 'es-ES';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  };

  const toggleRecording = () => {
    if (recordingState === 'recording') {
      setRecordingState('idle');
      setHasRecording(true);
      const avgScore = currentDrill.phonemeSupported
        ? Math.round(
            currentDrill.phonemes.reduce((s, p) => s + p.score, 0) /
              currentDrill.phonemes.length
          )
        : 86;
      const entry = {
        id: `ph-${Date.now()}`,
        phrase: currentDrill.text,
        type: mode === 'words' ? 'Word' : 'Sentence',
        score: avgScore,
        accuracy: Math.min(98, avgScore + 2),
        fluency: Math.max(75, avgScore - 2),
        timestamp: 'Just now',
        phonemeSupported: currentDrill.phonemeSupported,
      };
      setLastResult(entry);
      setHistory((prev) => [entry, ...prev]);
    } else {
      setRecordingState('recording');
    }
  };

  const playUserRecording = () => {
    setRecordingState('playback');
    setTimeout(() => setRecordingState('idle'), 1400);
  };

  return (
    <div>
      <PageHeader
        title="Pronunciation Lab"
        subtitle="Master word stress, cadence, and provider-supported phoneme accuracy."
        badge={<span className="gs-pill gs-pill-blue">{currentDrill.provider}</span>}
      />

      {/* Mode Tabs */}
      <div className="d-flex gap-2 mb-4">
        <button
          type="button"
          className={mode === 'words' ? 'gs-btn-primary' : 'gs-btn-secondary'}
          onClick={() => handleModeSwitch('words')}
        >
          Word Practice
        </button>
        <button
          type="button"
          className={mode === 'sentences' ? 'gs-btn-primary' : 'gs-btn-secondary'}
          onClick={() => handleModeSwitch('sentences')}
        >
          Sentence Practice
        </button>
      </div>

      <div className="row g-4">
        {/* Left: Practice Stage */}
        <div className="col-lg-7">
          <div className="gs-card p-4 mb-4">
            <div className="d-flex flex-wrap gap-2 mb-4">
              {drills.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setHasRecording(false);
                    setLastResult(null);
                  }}
                  className={
                    item.id === currentDrill.id
                      ? 'gs-pill gs-pill-violet border-0'
                      : 'gs-pill gs-pill-neutral border-0'
                  }
                  style={{ cursor: 'pointer', padding: '0.4rem 0.85rem' }}
                >
                  {item.text.length > 26 ? `${item.text.slice(0, 26)}…` : item.text}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-3 mb-4" style={{ background: 'var(--gs-bg-elevated)' }}>
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <span className="gs-text-dim gs-mono" style={{ fontSize: '0.85rem' }}>
                  {currentDrill.ipa}
                </span>
                <button
                  type="button"
                  className="gs-btn-secondary py-1 px-3"
                  onClick={playReferenceAudio}
                >
                  <Volume2 size={15} />
                  Reference Audio
                </button>
              </div>
              <h2 className="h3 fw-bold mb-1">{currentDrill.text}</h2>
              <p className="gs-text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                {currentDrill.meaning}
              </p>
            </div>

            {/* Waveform & Recording Controls */}
            <div className="p-3 rounded-3 mb-4" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--gs-border-subtle)' }}>
              <Waveform
                state={recordingState === 'recording' ? 'listening' : recordingState === 'playback' ? 'speaking' : 'idle'}
                bars={24}
                height={44}
              />
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3">
              <button
                type="button"
                className={recordingState === 'recording' ? 'btn btn-danger px-4 py-2 rounded-3 d-inline-flex align-items-center gap-2' : 'gs-btn-primary'}
                onClick={toggleRecording}
              >
                {recordingState === 'recording' ? <Square size={16} /> : <Mic size={16} />}
                {recordingState === 'recording' ? 'Stop & Assess' : 'Record Pronunciation'}
              </button>

              <button
                type="button"
                className="gs-btn-secondary"
                disabled={!hasRecording || recordingState === 'recording'}
                onClick={playUserRecording}
              >
                <Play size={15} />
                {recordingState === 'playback' ? 'Playing...' : 'Play My Recording'}
              </button>
            </div>
          </div>

          {/* Provider-Supported Phoneme Assessment Only */}
          <div className="gs-card p-4">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="h5 fw-bold mb-0">Phoneme Assessment</h3>
              <span className="gs-pill gs-pill-neutral">
                {currentDrill.phonemeSupported ? 'Provider-Supported IPA' : 'Phoneme Scoring Unavailable'}
              </span>
            </div>

            {currentDrill.phonemeSupported ? (
              <>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {currentDrill.phonemes.map((ph, idx) => (
                    <div
                      key={`${ph.symbol}-${idx}`}
                      className="p-2 px-3 rounded-3 text-center"
                      style={{
                        background:
                          ph.status === 'good'
                            ? 'var(--gs-success-soft)'
                            : 'var(--gs-warning-soft)',
                        border: `1px solid ${
                          ph.status === 'good'
                            ? 'rgba(16, 185, 129, 0.35)'
                            : 'rgba(245, 158, 11, 0.35)'
                        }`,
                        minWidth: 56,
                      }}
                    >
                      <div className="gs-mono fw-bold fs-5">/{ph.symbol}/</div>
                      <div style={{ fontSize: '0.75rem' }}>{ph.score}%</div>
                    </div>
                  ))}
                </div>

                {currentDrill.phonemes.some((p) => p.note) && (
                  <div className="d-flex flex-column gap-2">
                    {currentDrill.phonemes
                      .filter((p) => p.note)
                      .map((p, idx) => (
                        <div
                          key={idx}
                          className="p-2 px-3 rounded-3 d-flex align-items-center gap-2"
                          style={{ background: 'var(--gs-bg-elevated)', fontSize: '0.84rem' }}
                        >
                          <AlertTriangle size={15} className="text-warning flex-shrink-0" />
                          <span>
                            <strong>/{p.symbol}/:</strong> {p.note}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </>
            ) : (
              <div
                className="p-3 rounded-3 d-flex align-items-start gap-2"
                style={{
                  background: 'var(--gs-blue-soft)',
                  border: '1px solid var(--gs-border-blue)',
                  fontSize: '0.86rem',
                }}
              >
                <Info size={17} className="text-info flex-shrink-0 mt-1" />
                <div>
                  <strong>Provider-Supported Phoneme Boundary:</strong> Granular phoneme-level scoring is only displayed when supported by the configured speech provider for this language. Overall cadence and audio playback remain available.
                </div>
              </div>
            )}

            {lastResult && (
              <div className="mt-3 pt-3 border-top d-flex align-items-center gap-3" style={{ borderColor: 'var(--gs-border-subtle)' }}>
                <CheckCircle2 size={18} className="text-success" />
                <span style={{ fontSize: '0.88rem' }}>
                  Latest attempt scored <strong>{lastResult.score}% overall</strong> (Accuracy {lastResult.accuracy}% · Fluency {lastResult.fluency}%).
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Practice History */}
        <div className="col-lg-5">
          <div className="gs-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="h5 fw-bold mb-0 d-flex align-items-center gap-2">
                <History size={18} />
                Practice History
              </h3>
              <span className="gs-text-dim" style={{ fontSize: '0.78rem' }}>
                {history.length} sessions
              </span>
            </div>

            <div className="d-flex flex-column gap-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-3"
                  style={{
                    background: 'var(--gs-bg-elevated)',
                    border: '1px solid var(--gs-border-subtle)',
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                    <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>
                      {item.phrase}
                    </span>
                    <span className={`gs-pill ${item.score >= 88 ? 'gs-pill-success' : 'gs-pill-blue'}`}>
                      {item.score}%
                    </span>
                  </div>
                  <div className="d-flex justify-content-between gs-text-dim" style={{ fontSize: '0.76rem' }}>
                    <span>{item.type} · {item.phonemeSupported ? 'Phoneme IPA' : 'Audio'}</span>
                    <span>{item.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
