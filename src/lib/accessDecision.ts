/**
 * Pure access-decision logic for the NextAuth `authorized` callback.
 *
 * Extracted from src/auth.ts so the gate logic can be unit-tested without
 * importing next-auth (which pulls in ESM that Jest cannot load directly).
 */

export type AccessDecision =
  | { readonly action: 'allow' }
  | { readonly action: 'deny' }
  | { readonly action: 'redirect'; readonly to: string };

/**
 * Decide how the global gate should respond to a request.
 *
 * - Authenticated users on the login page are bounced to the app root.
 * - Unauthenticated users may view the login page but are denied every
 *   other route.
 * - Authenticated users are allowed through.
 */
export function decideAccess(isLoggedIn: boolean, isLoginPath: boolean): AccessDecision {
  if (isLoginPath) {
    // Already authenticated on the login page: bounce to the app root.
    return isLoggedIn ? { action: 'redirect', to: '/' } : { action: 'allow' };
  }

  // Protected route: only authenticated visitors get through.
  return isLoggedIn ? { action: 'allow' } : { action: 'deny' };
}