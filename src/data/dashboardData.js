export const WEEKLY_PROGRESS = [
  { day: 'Mon', minutes: 24, speaking: 12, lessons: 2 },
  { day: 'Tue', minutes: 35, speaking: 18, lessons: 3 },
  { day: 'Wed', minutes: 28, speaking: 15, lessons: 2 },
  { day: 'Thu', minutes: 42, speaking: 24, lessons: 3 },
  { day: 'Fri', minutes: 31, speaking: 19, lessons: 2 },
  { day: 'Sat', minutes: 48, speaking: 28, lessons: 4 },
  { day: 'Sun', minutes: 22, speaking: 14, lessons: 1 },
];

export const CONTINUE_LEARNING = {
  module: 'AI Classroom',
  route: '/app/classroom',
  title: 'Executive Updates & Project Timelines',
  subtitle: 'Unit 4 · Lesson 3 — Subjunctive triggers in status meetings',
  progressPercent: 68,
  estimatedMinutes: 12,
  level: 'B1',
};

export const AI_CONVERSATION_QUICK_STARTS = [
  {
    id: 'standup',
    title: 'Daily Product Standup',
    persona: 'Alex · Engineering Lead',
    duration: '8 min',
    difficulty: 'B1',
    tag: 'Professional',
  },
  {
    id: 'coffee-madrid',
    title: 'Café & Small Talk',
    persona: 'Sofia · Local Barista',
    duration: '5 min',
    difficulty: 'A2',
    tag: 'Everyday',
  },
  {
    id: 'interview-prep',
    title: 'Behavioral Interview',
    persona: 'Dr. Vance · Hiring Director',
    duration: '12 min',
    difficulty: 'B2',
    tag: 'Job Seeker',
  },
];

export const RECOMMENDED_LESSONS = [
  {
    id: 'rec-1',
    category: 'Pronunciation Lab',
    route: '/app/pronunciation',
    title: 'Rolling R & Tap Consonants',
    duration: '7 min',
    xp: '+45 XP',
    matchReason: 'Boosts clarity by 12%',
  },
  {
    id: 'rec-2',
    category: 'Vocabulary Builder',
    route: '/app/vocabulary',
    title: 'Quarterly Strategy & KPIs',
    duration: '10 min',
    xp: '+60 XP',
    matchReason: '14 words due for review',
  },
  {
    id: 'rec-3',
    category: 'Grammar',
    route: '/app/grammar',
    title: 'Por vs. Para in Business Contexts',
    duration: '9 min',
    xp: '+50 XP',
    matchReason: 'High-impact accuracy',
  },
];

export const RECENT_ACTIVITY = [
  {
    id: 'act-1',
    title: 'Completed AI Conversation: Client Discovery Call',
    module: 'AI Conversation Room',
    timeAgo: '2 hours ago',
    score: '91% fluency',
    status: 'success',
  },
  {
    id: 'act-2',
    title: 'Phoneme Drill: /ɾ/ vs /r/ minimal pairs',
    module: 'Pronunciation Lab',
    timeAgo: 'Yesterday',
    score: '87% accuracy',
    status: 'blue',
  },
  {
    id: 'act-3',
    title: 'Mastered 12 new flashcards in Negotiation Deck',
    module: 'Vocabulary Builder',
    timeAgo: '2 days ago',
    score: '+75 XP',
    status: 'violet',
  },
  {
    id: 'act-4',
    title: 'Submitted Executive Summary Rewrite',
    module: 'Writing Studio',
    timeAgo: '3 days ago',
    score: '94% clarity',
    status: 'success',
  },
];
