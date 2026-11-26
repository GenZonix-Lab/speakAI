export const SKILL_BREAKDOWN = [
  { skill: 'Speaking Fluency', score: 84, delta: '+6%', color: '#8b5cf6' },
  { skill: 'Pronunciation', score: 79, delta: '+9%', color: '#3b82f6' },
  { skill: 'Listening', score: 88, delta: '+4%', color: '#38bdf8' },
  { skill: 'Grammar Accuracy', score: 82, delta: '+5%', color: '#10b981' },
  { skill: 'Reading Comprehension', score: 91, delta: '+3%', color: '#a78bfa' },
  { skill: 'Writing Clarity', score: 86, delta: '+7%', color: '#60a5fa' },
];

export const MONTHLY_STUDY_TREND = [
  { label: 'W1', hours: 3.2 },
  { label: 'W2', hours: 4.1 },
  { label: 'W3', hours: 3.8 },
  { label: 'W4', hours: 5.4 },
];

export const MILESTONES = [
  { id: 'm-1', title: '14-Day Consistency Streak', date: 'Active', achieved: true },
  { id: 'm-2', title: '100 AI Conversation Turns', date: 'Achieved Nov 19', achieved: true },
  { id: 'm-3', title: 'B1 Executive Readiness', date: '78% complete', achieved: false },
  { id: 'm-4', title: '500 Mastered Vocabulary Terms', date: '342 / 500', achieved: false },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Essential daily practice for students and curious learners.',
    features: [
      '15 min/day AI Conversation Room',
      'Core Vocabulary & Grammar tracks',
      'Basic audio playback',
    ],
    current: false,
  },
  {
    id: 'pro',
    name: 'SpeakAI Pro',
    price: '$24',
    period: '/month',
    description: 'Unlimited fluency coaching, phoneme lab & career simulators.',
    features: [
      'Unlimited AI Conversation Room',
      'Provider-supported Phoneme Assessment',
      'Professional Communication Simulator',
      'Detailed CEFR & Progress Analytics',
    ],
    current: true,
    badge: 'Current Plan',
  },
  {
    id: 'team',
    name: 'Global Team',
    price: '$59',
    period: '/seat/mo',
    description: 'For universities, multinational teams, and talent programs.',
    features: [
      'Everything in Pro + SSO (Cognito/SAML)',
      'Custom industry roleplay scenarios',
      'Team readiness & usage dashboards',
    ],
    current: false,
  },
];

export const USAGE_METRICS = [
  { label: 'AI Conversation Minutes', used: 184, limit: 300, unit: 'min' },
  { label: 'Phoneme Assessments', used: 62, limit: 150, unit: 'checks' },
  { label: 'Writing AI Rewrites', used: 19, limit: 50, unit: 'reviews' },
];
