/**
 * Tests for the global proxy gate.
 *
 * The gate's decision logic lives in a pure helper (src/lib/accessDecision)
 * so it can be table-tested without loading next-auth, which Jest cannot
 * import as ESM in this setup. The proxy module itself is asserted through
 * its public surface (the exported `proxy` function and `config.matcher`) so
 * that a renamed export or an edited matcher pattern fails the suite.
 */

jest.mock('@/auth', () => ({
  auth: jest.fn(),
}));

import { decideAccess } from '../lib/accessDecision';
import * as proxyModule from '../proxy';

const EXPECTED_MATCHER = '/((?!api/auth|_next/static|_next/image|favicon.ico).*)';

describe('decideAccess', () => {
  it.each([
    { isLoggedIn: true, isLoginPath: true, expected: { action: 'redirect', to: '/' } },
    { isLoggedIn: true, isLoginPath: false, expected: { action: 'allow' } },
    { isLoggedIn: false, isLoginPath: true, expected: { action: 'allow' } },
    { isLoggedIn: false, isLoginPath: false, expected: { action: 'deny' } },
  ])('isLoggedIn=$isLoggedIn, isLoginPath=$isLoginPath', ({ isLoggedIn, isLoginPath, expected }) => {
    expect(decideAccess(isLoggedIn, isLoginPath)).toEqual(expected);
  });
});

describe('proxy module', () => {
  it('exports a function named proxy', () => {
    expect(typeof proxyModule.proxy).toBe('function');
  });

  it('exports the expected matcher config', () => {
    expect(proxyModule.config.matcher).toEqual([EXPECTED_MATCHER]);
  });
});

describe('matcher', () => {
  // Next.js compiles the matcher into an anchored regex (^...$) applied to the
  // whole pathname, so the exclusion applies to the first segment after the
  // leading '/'. Anchor the pattern the same way here.
  const [pattern] = proxyModule.config.matcher;
  const matches = (pathname: string) => new RegExp(`^${pattern}$`).test(pathname);

  it.each(['/', '/api/photos/x.jpg', '/api/sync/export'])('matches %s', (pathname) => {
    expect(matches(pathname)).toBe(true);
  });

  it.each(['/api/auth/session', '/_next/static/x.js'])('does not match %s', (pathname) => {
    expect(matches(pathname)).toBe(false);
  });
});