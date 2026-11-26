import { createContext, useContext, useState } from 'react';
import { SUPPORTED_LANGUAGES, CEFR_LEVELS } from '../data/languages';
import { cognitoAuthAdapter } from '../services/auth/cognitoBoundary';

const AppContext = createContext(null);

const DEFAULT_USER_PROFILE = {
  name: 'Elena Rostova',
  email: 'elena.rostova@genzonix.ai',
  role: 'Product Manager',
  audienceTrack: 'Professional',
  nativeLanguage: 'en',
  avatarInitials: 'ER',
  authMode: 'Preview Workspace',
};

export function AppProvider({ children }) {
  const [activeLanguageCode, setActiveLanguageCode] = useState('es');
  const [proficiencyLevel, setProficiencyLevel] = useState('B1');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(30);
  const [todayMinutes, setTodayMinutes] = useState(22);
  const [streakDays, setStreakDays] = useState(14);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(DEFAULT_USER_PROFILE);
  const [sessionActive, setSessionActive] = useState(true);

  const activeLanguage =
    SUPPORTED_LANGUAGES.find((lang) => lang.code === activeLanguageCode) ||
    SUPPORTED_LANGUAGES[0];

  const activeLevelInfo =
    CEFR_LEVELS.find((lvl) => lvl.code === proficiencyLevel) || CEFR_LEVELS[2];

  const enterPreviewWorkspace = () => {
    setSessionActive(true);
  };

  const leaveWorkspace = async () => {
    await cognitoAuthAdapter.signOut();
    setSessionActive(false);
  };

  const addLearningMinutes = (mins) => {
    setTodayMinutes((prev) => prev + mins);
  };

  const updateUserProfile = (updates) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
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
        sessionActive,
        enterPreviewWorkspace,
        leaveWorkspace,
        authStatus: cognitoAuthAdapter.getProviderStatus(),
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
