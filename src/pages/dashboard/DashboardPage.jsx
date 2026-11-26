import { Link } from 'react-router-dom';
import {
  Flame,
  Clock,
  Globe,
  Award,
  Play,
  Mic,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CEFR_LEVELS, SUPPORTED_LANGUAGES } from '../../data/languages';
import {
  WEEKLY_PROGRESS,
  CONTINUE_LEARNING,
  AI_CONVERSATION_QUICK_STARTS,
  RECOMMENDED_LESSONS,
  RECENT_ACTIVITY,
} from '../../data/dashboardData';
import { PageHeader } from '../../components/ui/PageHeader';
import { StatCard } from '../../components/ui/StatCard';
import { ProgressRing } from '../../components/ui/ProgressRing';

export function DashboardPage() {
  const {
    userProfile,
    activeLanguage,
    activeLanguageCode,
    setActiveLanguageCode,
    proficiencyLevel,
    setProficiencyLevel,
    activeLevelInfo,
    streakDays,
    todayMinutes,
    dailyGoalMinutes,
    setDailyGoalMinutes,
  } = useApp();

  const dailyGoalPct = Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100));
  const weeklyTotalMinutes = WEEKLY_PROGRESS.reduce((sum, d) => sum + d.minutes, 0);
  const maxDayMinutes = Math.max(...WEEKLY_PROGRESS.map((d) => d.minutes), 1);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${userProfile.name.split(' ')[0]}`}
        subtitle={`Your ${activeLanguage.name} fluency workspace · ${activeLevelInfo.label} (${proficiencyLevel})`}
        badge={<span className="gs-pill gs-pill-violet">{userProfile.audienceTrack} Track</span>}
        actions={
          <Link to="/app/conversation" className="gs-btn-primary">
            <Mic size={16} />
            Start AI Conversation
          </Link>
        }
      />

      {/* Top KPI Row */}
      <div className="row g-3 g-lg-4 mb-4">
        <div className="col-6 col-xl-3">
          <StatCard
            icon={Flame}
            label="Active Streak"
            value={`${streakDays} Days`}
            subtext="Personal best: 21 days"
            accent="warning"
            trend="+2d"
          />
        </div>
        <div className="col-6 col-xl-3">
          <StatCard
            icon={Clock}
            label="Learning Time"
            value={`${todayMinutes} min`}
            subtext={`${weeklyTotalMinutes} min this week`}
            accent="blue"
            trend="Today"
          />
        </div>
        <div className="col-6 col-xl-3">
          <div className="gs-card p-3 p-lg-4 h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div
                className="d-flex align-items-center justify-content-center"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '11px',
                  background: 'var(--gs-violet-soft)',
                  color: '#c4b5fd',
                }}
              >
                <Globe size={20} />
              </div>
              <span className="gs-pill gs-pill-neutral">{activeLanguage.flag}</span>
            </div>
            <div>
              <label htmlFor="dash-lang-select" className="gs-text-muted d-block mb-1" style={{ fontSize: '0.82rem' }}>
                Active Language
              </label>
              <select
                id="dash-lang-select"
                className="gs-select py-1 px-2 fw-semibold"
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
          </div>
        </div>
        <div className="col-6 col-xl-3">
          <div className="gs-card p-3 p-lg-4 h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div
                className="d-flex align-items-center justify-content-center"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '11px',
                  background: 'var(--gs-success-soft)',
                  color: '#6ee7b7',
                }}
              >
                <Award size={20} />
              </div>
              <span className="gs-pill gs-pill-success">CEFR</span>
            </div>
            <div>
              <label htmlFor="dash-level-select" className="gs-text-muted d-block mb-1" style={{ fontSize: '0.82rem' }}>
                Proficiency Level
              </label>
              <select
                id="dash-level-select"
                className="gs-select py-1 px-2 fw-semibold"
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
          </div>
        </div>
      </div>

      {/* Daily Goal + Continue Learning */}
      <div className="row g-4 mb-4">
        <div className="col-lg-4">
          <div className="gs-card p-4 h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h2 className="h5 fw-bold mb-1">Daily Goal</h2>
                <p className="gs-text-muted mb-0" style={{ fontSize: '0.84rem' }}>
                  {todayMinutes} of {dailyGoalMinutes} minutes completed
                </p>
              </div>
              <ProgressRing percent={dailyGoalPct} size={78} strokeWidth={7} label="Goal" />
            </div>
            <div className="pt-2 border-top" style={{ borderColor: 'var(--gs-border-subtle)' }}>
              <div className="d-flex align-items-center justify-content-between mb-1" style={{ fontSize: '0.8rem' }}>
                <span className="gs-text-dim">Adjust daily target</span>
                <span className="fw-semibold">{dailyGoalMinutes} min/day</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={dailyGoalMinutes}
                onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
                className="form-range"
                aria-label="Daily goal minutes"
              />
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div
            className="gs-card p-4 h-100 d-flex flex-column justify-content-between"
            style={{
              background:
                'linear-gradient(135deg, rgba(124, 58, 237, 0.16) 0%, rgba(17, 24, 43, 0.95) 60%)',
              borderColor: 'var(--gs-border-accent)',
            }}
          >
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <span className="gs-pill gs-pill-violet">
                <BookOpen size={13} />
                Continue Learning · {CONTINUE_LEARNING.module}
              </span>
              <span className="gs-pill gs-pill-neutral">
                {CONTINUE_LEARNING.estimatedMinutes} min left · {CONTINUE_LEARNING.level}
              </span>
            </div>

            <div className="my-2">
              <h2 className="h4 fw-bold mb-1">{CONTINUE_LEARNING.title}</h2>
              <p className="gs-text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                {CONTINUE_LEARNING.subtitle}
              </p>
            </div>

            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.78rem' }}>
                  <span className="gs-text-muted">Unit Progress</span>
                  <span className="fw-semibold">{CONTINUE_LEARNING.progressPercent}%</span>
                </div>
                <div
                  className="rounded-pill overflow-hidden"
                  style={{ height: 8, background: 'rgba(255,255,255,0.08)' }}
                >
                  <div
                    style={{
                      width: `${CONTINUE_LEARNING.progressPercent}%`,
                      height: '100%',
                      background: 'var(--gs-grad-brand)',
                    }}
                  />
                </div>
              </div>
              <Link to={CONTINUE_LEARNING.route} className="gs-btn-primary flex-shrink-0">
                <Play size={15} />
                Resume Lesson
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* AI Conversation Quick Start + Weekly Progress Chart */}
      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="gs-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h2 className="h5 fw-bold mb-0">AI Conversation Quick Start</h2>
                <p className="gs-text-muted mb-0" style={{ fontSize: '0.83rem' }}>
                  Jump into an adaptive speaking scenario
                </p>
              </div>
              <Link to="/app/conversation" className="gs-btn-ghost" style={{ fontSize: '0.82rem' }}>
                Open Room <ArrowRight size={14} />
              </Link>
            </div>

            <div className="d-flex flex-column gap-2">
              {AI_CONVERSATION_QUICK_STARTS.map((item) => (
                <Link
                  key={item.id}
                  to={`/app/conversation?scenario=${item.id}`}
                  className="p-3 rounded-3 d-flex align-items-center justify-content-between gap-3 gs-card-interactive"
                  style={{
                    background: 'var(--gs-bg-elevated)',
                    border: '1px solid var(--gs-border-subtle)',
                  }}
                >
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <span className="fw-semibold" style={{ fontSize: '0.92rem' }}>
                        {item.title}
                      </span>
                      <span className="gs-pill gs-pill-blue">{item.difficulty}</span>
                    </div>
                    <div className="gs-text-dim" style={{ fontSize: '0.8rem' }}>
                      {item.persona} · {item.duration} · {item.tag}
                    </div>
                  </div>
                  <div
                    className="d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: 'var(--gs-violet-soft)',
                      color: '#c4b5fd',
                    }}
                  >
                    <Mic size={16} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="gs-card p-4 h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h2 className="h5 fw-bold mb-0">Weekly Progress</h2>
                <p className="gs-text-muted mb-0" style={{ fontSize: '0.83rem' }}>
                  Total study & speaking minutes over the last 7 days
                </p>
              </div>
              <span className="gs-pill gs-pill-success">{weeklyTotalMinutes} min total</span>
            </div>

            <div
              className="d-flex align-items-end justify-content-between gap-2 pt-3"
              style={{ height: 185 }}
              role="img"
              aria-label="Weekly learning minutes bar chart"
            >
              {WEEKLY_PROGRESS.map((day) => {
                const heightPct = Math.round((day.minutes / maxDayMinutes) * 100);
                return (
                  <div
                    key={day.day}
                    className="flex-grow-1 d-flex flex-column align-items-center gap-2 h-100 justify-content-end"
                  >
                    <span className="gs-text-dim" style={{ fontSize: '0.72rem' }}>
                      {day.minutes}m
                    </span>
                    <div
                      className="w-100 rounded-top"
                      style={{
                        maxWidth: 32,
                        height: `${Math.max(14, heightPct * 0.72)}%`,
                        background: 'var(--gs-grad-brand)',
                        borderRadius: '8px 8px 4px 4px',
                        transition: 'height 0.35s ease',
                      }}
                      title={`${day.day}: ${day.minutes} min (${day.speaking} min speaking)`}
                    />
                    <span className="gs-text-muted fw-medium" style={{ fontSize: '0.78rem' }}>
                      {day.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Lessons + Recent Activity */}
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="gs-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="h5 fw-bold mb-0">Recommended Lessons</h2>
              <span className="gs-pill gs-pill-violet">
                <Sparkles size={12} /> AI Curated
              </span>
            </div>
            <div className="row g-3">
              {RECOMMENDED_LESSONS.map((lesson) => (
                <div key={lesson.id} className="col-md-4">
                  <Link
                    to={lesson.route}
                    className="p-3 rounded-3 d-flex flex-column justify-content-between h-100 gs-card-interactive"
                    style={{
                      background: 'var(--gs-bg-elevated)',
                      border: '1px solid var(--gs-border-subtle)',
                    }}
                  >
                    <div>
                      <div className="gs-text-dim mb-1" style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                        {lesson.category}
                      </div>
                      <div className="fw-semibold mb-2" style={{ fontSize: '0.9rem' }}>
                        {lesson.title}
                      </div>
                    </div>
                    <div>
                      <div className="gs-text-muted mb-2" style={{ fontSize: '0.76rem' }}>
                        {lesson.matchReason}
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="gs-text-dim" style={{ fontSize: '0.75rem' }}>{lesson.duration}</span>
                        <span className="gs-pill gs-pill-blue">{lesson.xp}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="gs-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="h5 fw-bold mb-0">Recent Activity</h2>
              <Link to="/app/analytics" className="gs-btn-ghost" style={{ fontSize: '0.8rem' }}>
                Analytics
              </Link>
            </div>
            <div className="d-flex flex-column gap-3">
              {RECENT_ACTIVITY.map((act) => (
                <div key={act.id} className="d-flex align-items-start gap-2">
                  <CheckCircle2 size={17} className="text-info flex-shrink-0 mt-1" />
                  <div className="flex-grow-1 min-w-0">
                    <div className="fw-medium" style={{ fontSize: '0.87rem' }}>
                      {act.title}
                    </div>
                    <div className="d-flex align-items-center gap-2 gs-text-dim" style={{ fontSize: '0.76rem' }}>
                      <span>{act.module}</span>
                      <span>•</span>
                      <span>{act.timeAgo}</span>
                    </div>
                  </div>
                  <span className={`gs-pill gs-pill-${act.status} flex-shrink-0`}>
                    {act.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
