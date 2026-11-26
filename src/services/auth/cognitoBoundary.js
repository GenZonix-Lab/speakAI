/**
 * AWS Cognito / Amplify Gen 2 Integration Boundary
 * ---------------------------------------------------------------------------
 * This module defines the clean contract for connecting Genzonix SpeakAI
 * to AWS Cognito / Amplify Gen 2 authentication in production.
 *
 * - No secrets are stored or exposed in the client bundle.
 * - Configuration is read from Vite public environment variables (VITE_*).
 * - No fake password validation or mock JWT generation is performed here.
 * - When Cognito is not yet configured, the UI enters an explicit
 *   "Preview Workspace" session state for frontend evaluation.
 */

export const COGNITO_CONFIG = {
  region: import.meta.env.VITE_AWS_REGION || '',
  userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID || '',
  userPoolClientId: import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID || '',
  oauthDomain: import.meta.env.VITE_COGNITO_OAUTH_DOMAIN || '',
  redirectSignIn: import.meta.env.VITE_COGNITO_REDIRECT_SIGN_IN || `${window.location.origin}/auth/callback`,
  redirectSignOut: import.meta.env.VITE_COGNITO_REDIRECT_SIGN_OUT || window.location.origin,
};

export function isCognitoConfigured() {
  return Boolean(
    COGNITO_CONFIG.region &&
      COGNITO_CONFIG.userPoolId &&
      COGNITO_CONFIG.userPoolClientId
  );
}

/**
 * Integration-ready auth adapter interface.
 * Replace the placeholder bodies with `@aws-amplify/auth` (Amplify Gen 2)
 * calls such as `signInWithRedirect`, `fetchAuthSession`, and `signOut`.
 */
export const cognitoAuthAdapter = {
  getProviderStatus() {
    return {
      configured: isCognitoConfigured(),
      provider: 'AWS Cognito / Amplify Gen 2',
      mode: isCognitoConfigured() ? 'cognito-live' : 'preview-boundary',
      missingEnvKeys: [
        !COGNITO_CONFIG.region && 'VITE_AWS_REGION',
        !COGNITO_CONFIG.userPoolId && 'VITE_COGNITO_USER_POOL_ID',
        !COGNITO_CONFIG.userPoolClientId && 'VITE_COGNITO_USER_POOL_CLIENT_ID',
      ].filter(Boolean),
    };
  },

  async initiateHostedSignIn(providerHint = 'Cognito') {
    if (!isCognitoConfigured()) {
      return {
        status: 'unconfigured',
        message: `AWS Cognito Hosted UI (${providerHint}) is ready to wire via Amplify Gen 2 once VITE_COGNITO_* environment variables are provided.`,
      };
    }
    // Production hook: await signInWithRedirect({ provider: providerHint });
    return { status: 'redirect_ready', provider: providerHint };
  },

  async handleOAuthCallback() {
    if (!isCognitoConfigured()) {
      return {
        status: 'preview',
        user: null,
      };
    }
    // Production hook: await fetchAuthSession();
    return { status: 'authenticated', user: null };
  },

  async signOut() {
    // Production hook: await signOut({ global: true });
    return { status: 'signed_out' };
  },
};
