import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  SpellCheck,
  Headphones,
  FileText,
  PenTool,
  Mic,
  AudioWaveform,
  Briefcase,
  BarChart3,
  Globe,
  User,
  CreditCard,
} from 'lucide-react';

export const NAVIGATION_GROUPS = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/app', icon: LayoutDashboard, end: true },
    ],
  },
  {
    id: 'learn',
    label: 'Learn',
    items: [
      { label: 'AI Classroom', to: '/app/classroom', icon: GraduationCap },
      { label: 'Vocabulary Builder', to: '/app/vocabulary', icon: BookOpen },
      { label: 'Grammar', to: '/app/grammar', icon: SpellCheck },
      { label: 'Listening', to: '/app/listening', icon: Headphones },
      { label: 'Reading', to: '/app/reading', icon: FileText },
      { label: 'Writing', to: '/app/writing', icon: PenTool },
    ],
  },
  {
    id: 'ai-practice',
    label: 'AI Practice',
    items: [
      { label: 'AI Conversation Room', to: '/app/conversation', icon: Mic },
      { label: 'Pronunciation Lab', to: '/app/pronunciation', icon: AudioWaveform },
    ],
  },
  {
    id: 'communication',
    label: 'Communication',
    items: [
      { label: 'Pro Simulator', to: '/app/pro-simulator', icon: Briefcase },
    ],
  },
  {
    id: 'progress',
    label: 'Progress',
    items: [
      { label: 'Progress Analytics', to: '/app/analytics', icon: BarChart3 },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    items: [
      { label: 'Language Settings', to: '/app/settings/language', icon: Globe },
      { label: 'Profile', to: '/app/settings/profile', icon: User },
      { label: 'Subscription & Usage', to: '/app/settings/subscription', icon: CreditCard },
    ],
  },
];
