import { useState } from 'react';
import { CheckCircle2, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUPPORTED_LANGUAGES, CEFR_LEVELS } from '../../data/languages';
import { PageHeader } from '../../components/ui/PageHeader';

export function LanguageSettingsPage() {
  const {
    activeLanguageCode,
    setActiveLanguageCode,
    activeLanguage,
    proficiencyLevel,
    setProficiencyLevel,
    dailyGoalMinutes,
    setDailyGoalMinutes,
  } = useApp();

  const [voiceSpeed, setVoiceSpeed] = useState('1.0');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div>
      <PageHeader
        title="Language Settings"
        subtitle="Configure your target language, CEFR baseline, AI voice pacing, and phoneme provider."
      />

      <form onSubmit={handleSave} className="gs-card p-4" style={{ maxWidth: 720 }}>
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label htmlFor="set-target-lang" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
              Target Language
            </label>
            <select
              id="set-target-lang"
              className="gs-select"
              value={activeLanguageCode}
              onChange={(e) => setActiveLanguageCode(e.target.value)}
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name} ({l.nativeName})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label htmlFor="set-cefr" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
              Proficiency Level (CEFR)
            </label>
            <select
              id="set-cefr"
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

          <div className="col-md-6">
            <label htmlFor="set-goal" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
              Daily Goal (Minutes)
            </label>
            <input
              id="set-goal"
              type="number"
              min="5"
              max="180"
              step="5"
              className="gs-input"
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="set-speed" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
              AI Tutor Speech Speed
            </label>
            <select
              id="set-speed"
              className="gs-select"
              value={voiceSpeed}
              onChange={(e) => setVoiceSpeed(e.target.value)}
            >
              <option value="0.8">0.8x · Deliberate</option>
              <option value="1.0">1.0x · Natural</option>
              <option value="1.15">1.15x · Native Fast</option>
            </select>
          </div>
        </div>

        <div className="p-3 rounded-3 mb-4 d-flex align-items-center justify-content-between" style={{ background: 'var(--gs-bg-elevated)' }}>
          <div className="d-flex align-items-center gap-2">
            <Globe size={18} className="text-info" />
            <div>
              <div className="fw-semibold" style={{ fontSize: '0.88rem' }}>
                Speech & Phoneme Engine
              </div>
              <div className="gs-text-dim" style={{ fontSize: '0.78rem' }}>
                {activeLanguage.phonemeProvider}
              </div>
            </div>
          </div>
          <span className={`gs-pill ${activeLanguage.phonemeSupported ? 'gs-pill-success' : 'gs-pill-neutral'}`}>
            {activeLanguage.phonemeSupported ? 'Phoneme IPA Active' : 'Audio Scoring Only'}
          </span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <button type="submit" className="gs-btn-primary">
            Save Language Preferences
          </button>
          {savedNotice && (
            <span className="text-success d-inline-flex align-items-center gap-1" style={{ fontSize: '0.86rem' }}>
              <CheckCircle2 size={16} /> Preferences updated
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
