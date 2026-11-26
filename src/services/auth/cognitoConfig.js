import { Amplify } from 'aws-amplify';

/**
 * Genzonix SpeakAI — AWS Cognito OAuth 2.0 (Authorization Code + PKCE) Configuration
 * Reuses the existing Genzonix AWS Cognito User Pool in ap-south-1.
 * No secrets (Google Client Secret / AWS IAM keys) are ever stored in client env vars.
 */
const origin = typeof window !== 'undefined' ? window.location.origin : '';

export const COGNITO_ENV = {
  region: import.meta.env.VITE_AWS_REGION || 'ap-south-1',
  userPoolId: (import.meta.env.VITE_COGNITO_USER_POOL_ID || '').trim(),
  userPoolClientId: (import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID || '').trim(),
  oauthDomain: (import.meta.env.VITE_COGNITO_OAUTH_DOMAIN || '')
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, ''),
  redirectSignIn:
    (import.meta.env.VITE_COGNITO_REDIRECT_SIGN_IN || '').trim() ||
    `${origin}/auth/callback`,
  redirectSignOut:
    (import.meta.env.VITE_COGNITO_REDIRECT_SIGN_OUT || '').trim() ||
    `${origin}/`,
};

export function getCognitoConfigStatus() {
  const missingEnvKeys = [
    !COGNITO_ENV.userPoolId && 'VITE_COGNITO_USER_POOL_ID',
    !COGNITO_ENV.userPoolClientId && 'VITE_COGNITO_USER_POOL_CLIENT_ID',
    !COGNITO_ENV.oauthDomain && 'VITE_COGNITO_OAUTH_DOMAIN',
  ].filter(Boolean);

  return {
    configured: missingEnvKeys.length === 0,
    region: COGNITO_ENV.region,
    provider: 'AWS Cognito (Google Federation · PKCE)',
    missingEnvKeys,
  };
}

let amplifyConfigured = false;

export function ensureAmplifyConfigured() {
  if (amplifyConfigured) return true;
  const status = getCognitoConfigStatus();
  if (!status.configured) return false;

  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: COGNITO_ENV.userPoolId,
        userPoolClientId: COGNITO_ENV.userPoolClientId,
        loginWith: {
          oauth: {
            domain: COGNITO_ENV.oauthDomain,
            scopes: ['openid', 'email', 'profile'],
            redirectSignIn: [COGNITO_ENV.redirectSignIn],
            redirectSignOut: [COGNITO_ENV.redirectSignOut],
            responseType: 'code', // Authorization Code Grant with PKCE
            providers: ['Google'],
          },
        },
      },
    },
  });

  amplifyConfigured = true;
  return true;
}
