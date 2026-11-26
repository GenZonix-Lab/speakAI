/**
 * Server-Side AWS Lambda: Cognito Pre Sign-Up Trigger (PreSignUp_ExternalProvider)
 * ---------------------------------------------------------------------------
 * Purpose:
 *   Safely links an incoming Google federated login to an existing native
 *   Cognito user in the same ap-south-1 User Pool so existing users retain
 *   their original Cognito `sub` and all user-owned data without duplicates.
 *
 * Security Guarantees:
 *   - Runs strictly server-side inside AWS Lambda (never in the browser).
 *   - Verifies Google's `email_verified === 'true'` claim before linking.
 *   - Never links based on unverified or client-supplied emails.
 *   - Handles already-linked identities and ambiguous matches safely.
 *
 * IAM Permissions Required on Lambda Execution Role:
 *   - cognito-idp:ListUsers
 *   - cognito-idp:AdminLinkProviderForUser
 */

import {
  CognitoIdentityProviderClient,
  ListUsersCommand,
  AdminLinkProviderForUserCommand,
} from '@aws-sdk/client-cognito-identity-provider';

const cognito = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION || 'ap-south-1',
});

export const handler = async (event) => {
  // Only handle external OIDC/OAuth provider sign-ups (e.g., Google)
  if (event.triggerSource !== 'PreSignUp_ExternalProvider') {
    return event;
  }

  const userPoolId = event.userPoolId;
  const userName = event.userName || '';
  const attrs = event.request?.userAttributes || {};
  const email = (attrs.email || '').trim().toLowerCase();
  const emailVerified = String(attrs.email_verified).toLowerCase() === 'true';

  // Expect Cognito external username format: "<ProviderName>_<ProviderUserId>", e.g. "Google_109283..."
  const underscoreIdx = userName.indexOf('_');
  if (underscoreIdx <= 0) {
    throw new Error('Invalid external provider username format.');
  }

  const providerName = userName.slice(0, underscoreIdx);
  const providerUserId = userName.slice(underscoreIdx + 1);

  if (providerName !== 'Google') {
    throw new Error('Only Google federation is permitted for SpeakAI.');
  }

  // SECURITY: Never link accounts unless Google verified the email claim
  if (!email || !emailVerified) {
    throw new Error(
      'Google account must have a verified email address to sign in or link to an existing account.'
    );
  }

  // Look up existing users with this verified email in the User Pool
  const listResult = await cognito.send(
    new ListUsersCommand({
      UserPoolId: userPoolId,
      Filter: `email = "${email.replace(/"/g, '\\"')}"`,
      Limit: 10,
    })
  );

  const existingUsers = (listResult.Users || []).filter(
    (u) => u.UserStatus !== 'EXTERNAL_PROVIDER'
  );

  if (existingUsers.length === 0) {
    // No existing native Cognito account -> allow Cognito to create a new Google-federated user
    event.response.autoConfirmUser = true;
    event.response.autoVerifyEmail = true;
    return event;
  }

  if (existingUsers.length > 1) {
    // Ambiguous collision: refuse automatic linking to prevent account takeover
    throw new Error(
      'Multiple accounts found for this email. Please contact Genzonix support for safe account recovery.'
    );
  }

  const targetUser = existingUsers[0];
  const targetEmailVerified = targetUser.Attributes?.some(
    (a) => a.Name === 'email_verified' && a.Value === 'true'
  );

  if (!targetEmailVerified) {
    // Prevent account takeover of an unverified native Cognito account
    throw new Error(
      'Existing account email is not verified. Complete account verification before linking Google.'
    );
  }

  // Check if Google is already linked to this user
  const identitiesAttr = targetUser.Attributes?.find((a) => a.Name === 'identities')?.Value;
  if (identitiesAttr) {
    try {
      const identities = JSON.parse(identitiesAttr);
      const alreadyLinked = identities.some(
        (id) => id.providerName === 'Google' && id.userId === providerUserId
      );
      if (alreadyLinked) {
        return event;
      }
    } catch {
      // Ignore malformed identities JSON and proceed to AdminLinkProviderForUser
    }
  }

  // Link Google identity to the existing native Cognito user, preserving their original `sub`
  await cognito.send(
    new AdminLinkProviderForUserCommand({
      UserPoolId: userPoolId,
      DestinationUser: {
        ProviderName: 'Cognito',
        ProviderAttributeValue: targetUser.Username,
      },
      SourceUser: {
        ProviderName: 'Google',
        ProviderAttributeName: 'Cognito_Subject',
        ProviderAttributeValue: providerUserId,
      },
    })
  );

  event.response.autoConfirmUser = true;
  event.response.autoVerifyEmail = true;
  return event;
};
