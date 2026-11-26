import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchAuthSession,
  fetchUserAttributes,
  getCurrentUser,
  signInWithRedirect,
  signOut,
} from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';
import { ensureAmplifyConfigured, getCognitoConfigStatus } from '../services/auth/cognitoConfig';

const AuthContext = createContext(null);

function buildAuthenticatedUser(currentUser, idTokenPayload, attributes) {
  const sub = idTokenPayload?.sub || currentUser?.userId || '';
  const email = attributes?.email || idTokenPayload?.email || '';
  const name =
    attributes?.name ||
    idTokenPayload?.name ||
    (email ? email.split('@')[0] : 'SpeakAI Learner');
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'GS';

  return {
    sub,
    username: currentUser?.username || sub,
    email,
    emailVerified:
      String(attributes?.email_verified ?? idTokenPayload?.email_verified).toLowerCase() === 'true',
    name,
    picture: attributes?.picture || idTokenPayload?.picture || '',
    initials,
    provider: 'Google (Cognito Federated)',
  };
}

export function AuthProvider({ children }) {
  const configStatus = getCognitoConfigStatus();
  const [status, setStatus] = useState(configStatus.configured ? 'loading' : 'unconfigured');
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const restoreSession = useCallback(async () => {
    const ready = ensureAmplifyConfigured();
    if (!ready) {
      setStatus('unconfigured');
      setUser(null);
      return null;
    }

    try {
      const session = await fetchAuthSession();
      const accessToken = session?.tokens?.accessToken;
      const idToken = session?.tokens?.idToken;

      if (!accessToken || !idToken) {
        setUser(null);
        setStatus('unauthenticated');
        return null;
      }

      const expMs = (idToken.payload?.exp || 0) * 1000;
      if (expMs && expMs <= Date.now()) {
        setUser(null);
        setStatus('unauthenticated');
        setError('Your session has expired. Please sign in again with Google.');
        return null;
      }

      const [currentUser, attributes] = await Promise.all([
        getCurrentUser(),
        fetchUserAttributes().catch(() => ({})),
      ]);

      const verifiedUser = buildAuthenticatedUser(currentUser, idToken.payload, attributes);
      if (!verifiedUser.sub) {
        throw new Error('Authenticated Cognito subject (sub) is missing.');
      }

      setUser(verifiedUser);
      setStatus('authenticated');
      setError(null);
      return verifiedUser;
    } catch {
      setUser(null);
      setStatus('unauthenticated');
      return null;
    }
  }, []);

  useEffect(() => {
    if (!configStatus.configured) return;

    const timer = setTimeout(() => {
      restoreSession();
    }, 0);

    const unsubscribe = Hub.listen('auth', ({ payload }) => {
      switch (payload.event) {
        case 'signInWithRedirect':
        case 'tokenRefresh':
          restoreSession();
          break;
        case 'signInWithRedirect_failure':
          setUser(null);
          setStatus('unauthenticated');
          setError('Google sign-in via Cognito could not be completed. Please try again.');
          break;
        case 'tokenRefresh_failure':
          setUser(null);
          setStatus('unauthenticated');
          setError('Your Cognito session expired. Please sign in again.');
          break;
        case 'signedOut':
          setUser(null);
          setStatus('unauthenticated');
          break;
        default:
          break;
      }
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [configStatus.configured, restoreSession]);

  const signInWithGoogle = useCallback(async () => {
    setError(null);
    const ready = ensureAmplifyConfigured();
    if (!ready) {
      setError(
        `AWS Cognito is not configured yet. Set ${configStatus.missingEnvKeys.join(', ')} in your environment.`
      );
      return;
    }
    try {
      await signInWithRedirect({ provider: 'Google' });
    } catch (err) {
      setError(err?.message || 'Unable to start Google sign-in.');
    }
  }, [configStatus.missingEnvKeys]);

  const signOutUser = useCallback(async () => {
    setError(null);
    if (!ensureAmplifyConfigured()) {
      setUser(null);
      setStatus('unconfigured');
      return;
    }
    try {
      await signOut({ global: true });
      setUser(null);
      setStatus('unauthenticated');
    } catch (err) {
      setError(err?.message || 'Unable to sign out cleanly.');
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        status,
        isAuthenticated: status === 'authenticated' && Boolean(user?.sub),
        isLoading: status === 'loading',
        user,
        error,
        clearError,
        configStatus,
        signInWithGoogle,
        signOutUser,
        restoreSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
