import { createContext, useContext, useMemo, useState } from 'react';
import { SUPPORTED_LANGUAGES, CEFR_LEVELS } from '../data/languages';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { user: authUser, configStatus } = useAuth();

  const [activeLanguageCode, setActiveLanguageCode] = useState('es');
  const [proficiencyLevel, setProficiencyLevel] = useState('B1');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(30);
  const [todayMinutes, setTodayMinutes] = useState(22);
  const [streakDays, setStreakDays] = useState(14);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Learner preferences keyed locally; identity (sub, email, name) comes strictly from Cognito
  const [learnerPrefs, setLearnerPrefs] = useState({
    role: 'Product Manager',
    audienceTrack: 'Professional',
    nativeLanguage: 'en',
  });

  const userProfile = useMemo(
    () => ({
      sub: authUser?.sub || '',
      name: authUser?.name || 'SpeakAI Learner',
      email: authUser?.email || '',
      avatarInitials: authUser?.initials || 'GS',
      picture: authUser?.picture || '',
      authMode: authUser ? authUser.provider : 'Unauthenticated',
      ...learnerPrefs,
    }),
    [authUser, learnerPrefs]
  );

  const activeLanguage =
    SUPPORTED_LANGUAGES.find((lang) => lang.code === activeLanguageCode) ||
    SUPPORTED_LANGUAGES[0];

  const activeLevelInfo =
    CEFR_LEVELS.find((lvl) => lvl.code === proficiencyLevel) || CEFR_LEVELS[2];

  const addLearningMinutes = (mins) => {
    setTodayMinutes((prev) => prev + mins);
  };

  const updateUserProfile = (updates) => {
    setLearnerPrefs((prev) => ({
      ...prev,
      role: updates.role ?? prev.role,
      audienceTrack: updates.audienceTrack ?? prev.audienceTrack,
      nativeLanguage: updates.nativeLanguage ?? prev.nativeLanguage,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        activeLanguage,
        activeLanguageCode,
        setActiveLanguageCode,
        proficiencyLevel,
        setProficiencyLevel,
        activeLevelInfo,
        dailyGoalMinutes,
        setDailyGoalMinutes,
        todayMinutes,
        addLearningMinutes,
        streakDays,
        setStreakDays,
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileNavOpen,
        setMobileNavOpen,
        userProfile,
        updateUserProfile,
        authStatus: configStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
