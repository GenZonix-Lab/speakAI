import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mic,
  AudioWaveform,
  Briefcase,
  Globe,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { Waveform } from '../../components/ui/Waveform';
import { SUPPORTED_LANGUAGES } from '../../data/languages';
import { SUBSCRIPTION_PLANS } from '../../data/analyticsAndSettingsData';

const AUDIENCE_TRACKS = [
  {
    title: 'Students',
    desc: 'Build academic fluency, exam readiness, and natural classroom participation.',
    badge: 'Study Abroad & Exams',
  },
  {
    title: 'Job Seekers',
    desc: 'Rehearse behavioral interviews and technical walkthroughs in your target language.',
    badge: 'Interview Confidence',
  },
  {
    title: 'Professionals',
    desc: 'Lead global standups, client escalations, and executive briefings with precision.',
    badge: 'Executive Presence',
  },
  {
    title: 'Lifelong Learners',
    desc: 'Explore cultures through adaptive stories, listening clips, and daily speaking habits.',
    badge: 'Global Connection',
  },
];

const CORE_CAPABILITIES = [
  {
    icon: Mic,
    title: 'AI Conversation Room',
    desc: 'Real-time voice & text dialogues with adaptive CEFR difficulty, live transcripts, and instant coaching.',
  },
  {
    icon: AudioWaveform,
    title: 'Pronunciation Lab',
    desc: 'Word and sentence drills with reference audio and provider-supported IPA phoneme scoring.',
  },
  {
    icon: Briefcase,
    title: 'Pro Communication Simulator',
    desc: 'High-stakes roleplay for interviews, negotiations, and stakeholder updates with rubric scoring.',
  },
  {
    icon: GraduationCap,
    title: '6-Skill AI Classroom',
    desc: 'Integrated Classroom, Vocabulary, Grammar, Listening, Reading, and Writing studios.',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    desc: 'Track CEFR growth, daily streaks, and skill-by-skill fluency gains over time.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-Ready Auth',
    desc: 'Built with clean AWS Cognito & Amplify Gen 2 boundaries for secure SSO and user pools.',
  },
];

export function LandingPage() {
  return (
    <div style={{ background: 'var(--gs-bg-base)', minHeight: '100vh' }}>
      {/* Top Navbar */}
      <header
        className="sticky-top border-bottom"
        style={{
          background: 'rgba(6, 9, 19, 0.82)',
          backdropFilter: 'blur(16px)',
          borderColor: 'var(--gs-border-subtle)',
        }}
      >
        <div className="container py-3 d-flex align-items-center justify-content-between gap-3">
          <Link to="/" aria-label="Genzonix SpeakAI">
            <BrandLogo size={34} />
          </Link>

          <nav className="d-none d-md-flex align-items-center gap-4" style={{ fontSize: '0.9rem' }}>
            <a href="#capabilities" className="gs-text-muted">Capabilities</a>
            <a href="#audiences" className="gs-text-muted">Who It’s For</a>
            <a href="#pricing" className="gs-text-muted">Plans</a>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <Link to="/auth/sign-in" className="gs-btn-ghost">
              Sign In
            </Link>
            <Link to="/app" className="gs-btn-primary">
              Launch Workspace
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="py-5"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(124, 58, 237, 0.25), transparent 60%)',
        }}
      >
        <div className="container py-4 py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="gs-pill gs-pill-violet mb-3">
                <Sparkles size={13} />
                Multilingual AI Fluency Platform
              </span>
              <h1
                className="display-4 fw-bold mb-3"
                style={{ lineHeight: 1.08, letterSpacing: '-0.03em' }}
              >
                Speak confidently.{' '}
                <span className="gs-text-gradient">Connect globally.</span>
              </h1>
              <p className="lead gs-text-muted mb-4" style={{ fontSize: '1.08rem', maxWidth: 540 }}>
                Master real-world conversations, executive communication, and native-level pronunciation with an intelligent AI coach tailored to your career and goals.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <Link to="/app" className="gs-btn-primary px-4 py-2.5">
                  Explore Interactive Workspace
                  <ArrowRight size={17} />
                </Link>
                <Link to="/auth/sign-up" className="gs-btn-secondary px-4 py-2.5">
                  Create Cognito Account
                </Link>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-3 gs-text-dim" style={{ fontSize: '0.84rem' }}>
                <span className="d-inline-flex align-items-center gap-1">
                  <Globe size={15} className="text-info" /> 6 Global Languages
                </span>
                <span>•</span>
                <span>CEFR A1–C2 Adaptive</span>
                <span>•</span>
                <span>Phoneme-Level Feedback</span>
              </div>
            </div>

            {/* Hero Interactive Preview Card */}
            <div className="col-lg-6">
              <div className="gs-card-glass p-4 p-lg-4 position-relative" style={{ boxShadow: 'var(--gs-shadow-glow)' }}>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className="rounded-circle d-inline-block"
                      style={{ width: 10, height: 10, background: 'var(--gs-success)' }}
                    />
                    <span className="fw-semibold" style={{ fontSize: '0.88rem' }}>
                      AI Conversation Room · Live Preview
                    </span>
                  </div>
                  <span className="gs-pill gs-pill-blue">Spanish · B1</span>
                </div>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: 'rgba(6, 9, 19, 0.65)', border: '1px solid var(--gs-border-subtle)' }}
                >
                  <div className="gs-text-dim mb-1" style={{ fontSize: '0.75rem' }}>
                    Mateo AI · Engineering Lead
                  </div>
                  <div style={{ fontSize: '0.95rem' }}>
                    “¡Hola! Could you walk us through your top priority for today’s release?”
                  </div>
                </div>

                <div className="my-3 py-2 px-3 rounded-3 d-flex align-items-center justify-content-between" style={{ background: 'rgba(139, 92, 246, 0.08)' }}>
                  <Waveform state="speaking" bars={20} height={38} />
                  <span className="gs-pill gs-pill-violet ms-3">92% Fluency</span>
                </div>

                <div className="d-flex flex-wrap gap-2 mt-3">
                  {SUPPORTED_LANGUAGES.slice(0, 5).map((lang) => (
                    <span key={lang.code} className="gs-pill gs-pill-neutral">
                      {lang.flag} · {lang.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="gs-pill gs-pill-blue mb-2">Platform Architecture</span>
            <h2 className="h2 fw-bold">Everything you need to go from study to fluency</h2>
            <p className="gs-text-muted mx-auto" style={{ maxWidth: 620 }}>
              Built for serious learners who want structured skill acquisition paired with realistic AI speaking practice.
            </p>
          </div>
          <div className="row g-4">
            {CORE_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="col-md-6 col-lg-4">
                  <div className="gs-card gs-card-interactive p-4 h-100">
                    <div
                      className="d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        background: 'var(--gs-violet-soft)',
                        color: '#c4b5fd',
                      }}
                    >
                      <Icon size={21} />
                    </div>
                    <h3 className="h5 fw-semibold mb-2">{cap.title}</h3>
                    <p className="gs-text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                      {cap.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audience Tracks */}
      <section id="audiences" className="py-5" style={{ background: 'var(--gs-bg-elevated)' }}>
        <div className="container py-4">
          <div className="mb-4">
            <span className="gs-pill gs-pill-violet mb-2">Tailored Paths</span>
            <h2 className="h2 fw-bold">Designed for every global ambition</h2>
          </div>
          <div className="row g-4">
            {AUDIENCE_TRACKS.map((track) => (
              <div key={track.title} className="col-sm-6 col-lg-3">
                <div className="gs-card p-4 h-100">
                  <span className="gs-pill gs-pill-neutral mb-3">{track.badge}</span>
                  <h3 className="h5 fw-bold mb-2">{track.title}</h3>
                  <p className="gs-text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                    {track.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="h2 fw-bold">Transparent plans for individuals & teams</h2>
            <p className="gs-text-muted">Start free and scale when you need unlimited AI coaching.</p>
          </div>
          <div className="row g-4 justify-content-center">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div key={plan.id} className="col-md-6 col-lg-4">
                <div
                  className="gs-card p-4 h-100 d-flex flex-column justify-content-between"
                  style={
                    plan.current
                      ? { borderColor: 'var(--gs-border-accent)', boxShadow: 'var(--gs-shadow-glow)' }
                      : undefined
                  }
                >
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h3 className="h5 fw-bold mb-0">{plan.name}</h3>
                      {plan.current && <span className="gs-pill gs-pill-violet">Most Popular</span>}
                    </div>
                    <div className="mb-3">
                      <span className="display-6 fw-bold">{plan.price}</span>
                      <span className="gs-text-dim">{plan.period}</span>
                    </div>
                    <p className="gs-text-muted mb-3" style={{ fontSize: '0.88rem' }}>
                      {plan.description}
                    </p>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                      {plan.features.map((f) => (
                        <li key={f} className="d-flex align-items-start gap-2" style={{ fontSize: '0.87rem' }}>
                          <CheckCircle2 size={16} className="text-info flex-shrink-0 mt-1" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to="/app"
                    className={plan.current ? 'gs-btn-primary w-100' : 'gs-btn-secondary w-100'}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 border-top" style={{ borderColor: 'var(--gs-border-subtle)' }}>
        <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
          <BrandLogo size={28} />
          <div className="gs-text-dim" style={{ fontSize: '0.82rem' }}>
            © {new Date().getFullYear()} Genzonix SpeakAI. Speak confidently. Connect globally.
          </div>
        </div>
      </footer>
    </div>
  );
}
