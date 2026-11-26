import { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Play,
  Square,
  Volume2,
  VolumeX,
  Send,
  Sparkles,
  WifiOff,
  Clock,
  Languages,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUPPORTED_LANGUAGES, CEFR_LEVELS } from '../../data/languages';
import { CONVERSATION_SCENARIOS } from '../../data/practiceData';
import { PageHeader } from '../../components/ui/PageHeader';
import { Waveform } from '../../components/ui/Waveform';

const SESSION_STATES = ['idle', 'listening', 'speaking', 'processing', 'disconnected'];

export function ConversationRoomPage() {
  const { activeLanguage, activeLanguageCode, setActiveLanguageCode, proficiencyLevel, setProficiencyLevel } =
    useApp();

  const [scenarioId, setScenarioId] = useState(CONVERSATION_SCENARIOS[0].id);
  const scenario =
    CONVERSATION_SCENARIOS.find((s) => s.id === scenarioId) || CONVERSATION_SCENARIOS[0];

  const [roomState, setRoomState] = useState('idle'); // idle | listening | speaking | processing | disconnected
  const [sessionActive, setSessionActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const [turnIndex, setTurnIndex] = useState(0);

  const [transcript, setTranscript] = useState([
    {
      id: 'init-1',
      sender: 'ai',
      speaker: scenario.personaName,
      text: scenario.initialPrompt,
      translation: scenario.initialTranslation,
      timestamp: '00:00',
    },
  ]);

  const [latestFeedback, setLatestFeedback] = useState({
    fluency: 90,
    grammar: 92,
    vocabulary: 87,
    tip: 'Speak at a steady pace and use transition connectors to structure your thoughts.',
  });

  // Timer when session is active
  useEffect(() => {
    if (!sessionActive || roomState === 'disconnected') return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [sessionActive, roomState]);

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleScenarioChange = (newId) => {
    const next = CONVERSATION_SCENARIOS.find((s) => s.id === newId) || CONVERSATION_SCENARIOS[0];
    setScenarioId(newId);
    setTurnIndex(0);
    setElapsedSeconds(0);
    setSessionActive(false);
    setRoomState('idle');
    setTranscript([
      {
        id: `init-${newId}`,
        sender: 'ai',
        speaker: next.personaName,
        text: next.initialPrompt,
        translation: next.initialTranslation,
        timestamp: '00:00',
      },
    ]);
  };

  const handleStartStop = () => {
    if (sessionActive) {
      setSessionActive(false);
      setRoomState('idle');
    } else {
      setSessionActive(true);
      setRoomState('listening');
    }
  };

  const handleMicToggle = () => {
    if (roomState === 'disconnected') return;
    if (!sessionActive) {
      setSessionActive(true);
      setRoomState('listening');
      return;
    }
    if (roomState === 'listening') {
      // Simulate user finishing speech -> processing -> AI speaking
      setRoomState('processing');
      setTimeout(() => {
        const sample =
          scenario.sampleUserResponses[turnIndex % scenario.sampleUserResponses.length];
        const ts = formatTimer(elapsedSeconds);
        setTranscript((prev) => [
          ...prev,
          {
            id: `u-${Date.now()}`,
            sender: 'user',
            speaker: 'You',
            text: sample.text,
            translation: sample.translation,
            timestamp: ts,
          },
          {
            id: `a-${Date.now() + 1}`,
            sender: 'ai',
            speaker: scenario.personaName,
            text: sample.aiReply,
            translation: sample.aiTranslation,
            timestamp: ts,
          },
        ]);
        setLatestFeedback(sample.feedback);
        setTurnIndex((i) => i + 1);
        setRoomState('speaking');
        setTimeout(() => {
          setRoomState('idle');
        }, 1600);
      }, 850);
    } else {
      setRoomState('listening');
    }
  };

  const handleSendText = (e) => {
    e.preventDefault();
    if (!customInput.trim() || roomState === 'disconnected') return;
    const userText = customInput.trim();
    setCustomInput('');
    setSessionActive(true);
    setRoomState('processing');

    const ts = formatTimer(elapsedSeconds);
    setTranscript((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        speaker: 'You',
        text: userText,
        translation: null,
        timestamp: ts,
      },
    ]);

    setTimeout(() => {
      setTranscript((prev) => [
        ...prev,
        {
          id: `a-${Date.now() + 1}`,
          sender: 'ai',
          speaker: scenario.personaName,
          text: `Gracias por compartir eso. En un contexto ${proficiencyLevel}, podrías ampliar un poco más el impacto de tu propuesta.`,
          translation: `Thank you for sharing that. In a ${proficiencyLevel} context, you could elaborate a bit more on the impact of your proposal.`,
          timestamp: formatTimer(elapsedSeconds + 1),
        },
      ]);
      setLatestFeedback({
        fluency: 91,
        grammar: 89,
        vocabulary: 90,
        tip: 'Clear response! Try adding a concrete metric or timeframe next.',
      });
      setRoomState('speaking');
      setTimeout(() => setRoomState('idle'), 1400);
    }, 700);
  };

  const stateBadgeClass = {
    idle: 'gs-pill-neutral',
    listening: 'gs-pill-blue',
    speaking: 'gs-pill-violet',
    processing: 'gs-pill-warning',
    disconnected: 'gs-pill-danger',
  }[roomState];

  return (
    <div>
      <PageHeader
        title="AI Conversation Room"
        subtitle="Real-time voice & text coaching with adaptive CEFR difficulty and live feedback."
        badge={<span className={`gs-pill ${stateBadgeClass} text-capitalize`}>{roomState}</span>}
        actions={
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <div className="gs-pill gs-pill-neutral gs-mono">
              <Clock size={13} />
              {formatTimer(elapsedSeconds)}
            </div>
            <button
              type="button"
              className="gs-btn-secondary py-1 px-3"
              onClick={() => setShowTranslations((v) => !v)}
            >
              <Languages size={15} />
              {showTranslations ? 'Hide Translations' : 'Show Translations'}
            </button>
          </div>
        }
      />

      {/* Controls Bar: Scenario, Language, Difficulty, State Inspector */}
      <div className="gs-card p-3 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label htmlFor="conv-scenario" className="gs-text-muted d-block mb-1" style={{ fontSize: '0.78rem' }}>
              Conversation Scenario
            </label>
            <select
              id="conv-scenario"
              className="gs-select"
              value={scenarioId}
              onChange={(e) => handleScenarioChange(e.target.value)}
            >
              {CONVERSATION_SCENARIOS.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.title}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label htmlFor="conv-lang" className="gs-text-muted d-block mb-1" style={{ fontSize: '0.78rem' }}>
              Language
            </label>
            <select
              id="conv-lang"
              className="gs-select"
              value={activeLanguageCode}
              onChange={(e) => setActiveLanguageCode(e.target.value)}
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label htmlFor="conv-diff" className="gs-text-muted d-block mb-1" style={{ fontSize: '0.78rem' }}>
              Difficulty (CEFR)
            </label>
            <select
              id="conv-diff"
              className="gs-select"
              value={proficiencyLevel}
              onChange={(e) => setProficiencyLevel(e.target.value)}
            >
              {CEFR_LEVELS.map((lvl) => (
                <option key={lvl.code} value={lvl.code}>
                  {lvl.code} · {lvl.label}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <div className="gs-text-muted mb-1" style={{ fontSize: '0.78rem' }}>
              Room State Preview
            </div>
            <div className="d-flex flex-wrap gap-1">
              {SESSION_STATES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setRoomState(st)}
                  className={`btn btn-sm text-capitalize ${
                    roomState === st ? 'gs-btn-primary py-1 px-2' : 'gs-btn-ghost py-1 px-2'
                  }`}
                  style={{ fontSize: '0.74rem' }}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left: AI Avatar, Waveform, Mic & Controls */}
        <div className="col-lg-5">
          <div className="gs-card p-4 h-100 d-flex flex-column justify-content-between text-center">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="gs-pill gs-pill-neutral">{scenario.personaRole}</span>
                <span className="gs-text-dim" style={{ fontSize: '0.78rem' }}>
                  {activeLanguage.name} · {proficiencyLevel}
                </span>
              </div>

              {/* AI Avatar Orb */}
              <div className="my-4 d-flex flex-column align-items-center">
                <div className="position-relative d-flex align-items-center justify-content-center" style={{ width: 132, height: 132 }}>
                  {(roomState === 'listening' || roomState === 'speaking') && (
                    <span
                      className="position-absolute rounded-circle"
                      style={{
                        inset: -10,
                        border: `2px solid ${roomState === 'listening' ? '#38bdf8' : '#8b5cf6'}`,
                        animation: 'gs-pulse-ring 1.8s infinite',
                      }}
                    />
                  )}
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: 118,
                      height: 118,
                      background:
                        roomState === 'disconnected'
                          ? 'rgba(239, 68, 68, 0.14)'
                          : 'radial-gradient(circle at 35% 30%, #8b5cf6, #1d4ed8 70%, #0b1120)',
                      boxShadow:
                        roomState === 'disconnected'
                          ? 'none'
                          : '0 0 38px rgba(124, 58, 237, 0.42)',
                      border: '1px solid rgba(255,255,255,0.18)',
                    }}
                  >
                    {roomState === 'disconnected' ? (
                      <WifiOff size={36} className="text-danger" />
                    ) : (
                      <Sparkles size={38} color="#ffffff" />
                    )}
                  </div>
                </div>
                <h2 className="h5 fw-bold mt-3 mb-1">{scenario.personaName}</h2>
                <p className="gs-text-muted mb-0" style={{ fontSize: '0.84rem' }}>
                  {roomState === 'idle' && 'Ready when you are — press the microphone to speak.'}
                  {roomState === 'listening' && 'Listening to your voice...'}
                  {roomState === 'speaking' && `${scenario.personaName} is responding...`}
                  {roomState === 'processing' && 'Analyzing pronunciation & phrasing...'}
                  {roomState === 'disconnected' && 'Audio stream disconnected. Reconnect to resume.'}
                </p>
              </div>

              {/* Animated Waveform */}
              <div
                className="p-3 rounded-3 mb-4"
                style={{
                  background: 'var(--gs-bg-elevated)',
                  border: '1px solid var(--gs-border-subtle)',
                }}
              >
                <Waveform state={roomState} bars={22} height={46} />
              </div>
            </div>

            {/* Action Controls */}
            <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
              <button
                type="button"
                className={sessionActive ? 'gs-btn-secondary' : 'gs-btn-primary'}
                onClick={handleStartStop}
              >
                {sessionActive ? <Square size={15} /> : <Play size={15} />}
                {sessionActive ? 'Stop Session' : 'Start Session'}
              </button>

              <button
                type="button"
                onClick={handleMicToggle}
                disabled={roomState === 'disconnected'}
                aria-label={roomState === 'listening' ? 'Stop speaking and send' : 'Start speaking'}
                className="d-flex align-items-center justify-content-center border-0"
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  background:
                    roomState === 'listening'
                      ? 'var(--gs-danger)'
                      : 'var(--gs-grad-brand)',
                  color: '#ffffff',
                  cursor: roomState === 'disconnected' ? 'not-allowed' : 'pointer',
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.35)',
                }}
              >
                {roomState === 'listening' ? <MicOff size={22} /> : <Mic size={22} />}
              </button>

              <button
                type="button"
                className="gs-btn-secondary"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute AI audio' : 'Mute AI audio'}
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {muted ? 'Muted' : 'Audio On'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Transcript + Feedback Panel */}
        <div className="col-lg-7 d-flex flex-column gap-4">
          <div className="gs-card p-4 flex-grow-1 d-flex flex-column" style={{ minHeight: 360 }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="h5 fw-bold mb-0">Live Transcript</h2>
              <span className="gs-text-dim" style={{ fontSize: '0.78rem' }}>
                {transcript.length} messages
              </span>
            </div>

            <div
              className="flex-grow-1 d-flex flex-column gap-3 overflow-auto pe-1 mb-3"
              style={{ maxHeight: 310 }}
            >
              {transcript.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-3 ${msg.sender === 'user' ? 'ms-auto' : ''}`}
                  style={{
                    maxWidth: '88%',
                    background:
                      msg.sender === 'user'
                        ? 'rgba(59, 130, 246, 0.16)'
                        : 'var(--gs-bg-elevated)',
                    border: `1px solid ${
                      msg.sender === 'user'
                        ? 'var(--gs-border-blue)'
                        : 'var(--gs-border-subtle)'
                    }`,
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center gap-3 mb-1">
                    <span className="fw-semibold" style={{ fontSize: '0.78rem', color: '#c4b5fd' }}>
                      {msg.speaker}
                    </span>
                    <span className="gs-text-dim gs-mono" style={{ fontSize: '0.7rem' }}>
                      {msg.timestamp}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.92rem' }}>{msg.text}</div>
                  {showTranslations && msg.translation && (
                    <div className="gs-text-muted mt-1 pt-1 border-top" style={{ fontSize: '0.8rem', borderColor: 'var(--gs-border-subtle)' }}>
                      {msg.translation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSendText} className="d-flex gap-2">
              <input
                type="text"
                className="gs-input"
                placeholder={`Type a response in ${activeLanguage.name} or use the microphone...`}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                disabled={roomState === 'disconnected'}
              />
              <button
                type="submit"
                className="gs-btn-primary flex-shrink-0"
                disabled={!customInput.trim() || roomState === 'disconnected'}
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </div>

          {/* Feedback Panel */}
          <div className="gs-card p-4">
            <h2 className="h6 fw-bold mb-3">Real-Time AI Feedback</h2>
            <div className="row g-3 mb-3">
              {[
                { label: 'Fluency', val: latestFeedback.fluency },
                { label: 'Grammar', val: latestFeedback.grammar },
                { label: 'Vocabulary', val: latestFeedback.vocabulary },
              ].map((metric) => (
                <div key={metric.label} className="col-4">
                  <div className="p-2 rounded-3 text-center" style={{ background: 'var(--gs-bg-elevated)' }}>
                    <div className="gs-text-dim" style={{ fontSize: '0.75rem' }}>{metric.label}</div>
                    <div className="fw-bold fs-5 gs-text-gradient">{metric.val}%</div>
                  </div>
                </div>
              ))}
            </div>
            <div
              className="p-3 rounded-3"
              style={{ background: 'var(--gs-violet-soft)', border: '1px solid var(--gs-border-accent)', fontSize: '0.86rem' }}
            >
              <strong>Coach Tip:</strong> {latestFeedback.tip}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
