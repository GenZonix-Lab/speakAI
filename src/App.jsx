import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AuthCallback } from './components/auth/AuthCallback';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/landing/LandingPage';
import { AuthPage } from './pages/auth/AuthPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { ConversationRoomPage } from './pages/practice/ConversationRoomPage';
import { PronunciationLabPage } from './pages/practice/PronunciationLabPage';
import { ClassroomPage } from './pages/learn/ClassroomPage';
import { VocabularyPage } from './pages/learn/VocabularyPage';
import { GrammarPage } from './pages/learn/GrammarPage';
import { ListeningPage } from './pages/learn/ListeningPage';
import { ReadingPage } from './pages/learn/ReadingPage';
import { WritingPage } from './pages/learn/WritingPage';
import { ProSimulatorPage } from './pages/communication/ProSimulatorPage';
import { AnalyticsPage } from './pages/analytics/AnalyticsPage';
import { LanguageSettingsPage } from './pages/settings/LanguageSettingsPage';
import { ProfilePage } from './pages/settings/ProfilePage';
import { SubscriptionPage } from './pages/settings/SubscriptionPage';

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth/sign-in" element={<AuthPage />} />
            <Route path="/auth/sign-up" element={<Navigate to="/auth/sign-in" replace />} />
            <Route path="/auth/callback" element={<AuthCallback />} />

            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppShell />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardPage />} />
              <Route path="classroom" element={<ClassroomPage />} />
              <Route path="vocabulary" element={<VocabularyPage />} />
              <Route path="grammar" element={<GrammarPage />} />
              <Route path="listening" element={<ListeningPage />} />
              <Route path="reading" element={<ReadingPage />} />
              <Route path="writing" element={<WritingPage />} />
              <Route path="conversation" element={<ConversationRoomPage />} />
              <Route path="pronunciation" element={<PronunciationLabPage />} />
              <Route path="pro-simulator" element={<ProSimulatorPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="settings/language" element={<LanguageSettingsPage />} />
              <Route path="settings/profile" element={<ProfilePage />} />
              <Route path="settings/subscription" element={<SubscriptionPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}
