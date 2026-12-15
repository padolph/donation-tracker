/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * @jest-environment node
 */
import * as fs from 'fs';
import * as path from 'path';
import { UNAUTHORIZED_ERROR } from '@/lib/authGuard';

// The one action that intentionally skips the session guard: the first-run
// bootstrap that sets the initial APP_PASSWORD. It cannot require a session
// (you must be able to set the first password before any session exists), and
// it refuses to run once a password is configured, so it cannot be used to
// take over an app. Every other action must enforce the contract.
//
// This is an explicit allowlist, NOT a hard-coded list of actions to test. The
// test below discovers every export of every action module and asserts that the
// set of exports that do NOT enforce the unauthorized contract is exactly this
// list. Adding a new unguarded action fails the test, and so does removing or
// renaming setupPassword without updating the list here.
const BOOTSTRAP_ACTIONS = ['authActions.setupPassword'];

// "no session": auth() always resolves to null.
jest.mock('@/auth', () => ({
  auth: () => Promise.resolve(null),
}));

// Recording deep mock: any prisma method invocation is recorded, at any nesting
// depth, so the test can prove the auth guard runs before any query.
const mockPrismaCalls: string[] = [];

jest.mock('@/lib/prisma', () => {
  function createDeepMock(name: string): unknown {
    const fn = () => {
      mockPrismaCalls.push(name);
      return Promise.resolve(undefined);
    };
    return new Proxy(fn, {
      get: (_target, prop) => {
        if (typeof prop !== 'string') return undefined;
        // Never treat the mock as a thenable, so `await` on it can't hang.
        if (prop === 'then' || prop === 'catch' || prop === 'finally') return undefined;
        return createDeepMock(prop);
      },
    });
  }
  return {
    __esModule: true,
    prisma: createDeepMock('prisma'),
  };
});

describe('action auth contract (P3-B)', () => {
  it('every exported action enforces the unauthorized contract without a session', async () => {
    const actionsDir = path.join(__dirname, '..');
    const moduleFiles = fs
      .readdirSync(actionsDir)
      .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
      .sort();

    // Sanity: the discovery must actually find the action modules.
    expect(moduleFiles.length).toBeGreaterThan(0);

    const unguarded: string[] = [];

    for (const file of moduleFiles) {
      // Dynamic discovery: the path is built from readdirSync, so it cannot be a
      // literal. This is the mechanism that lets the test catch a newly added,
      // unguarded action without editing this file.
      // eslint-disable-next-line security/detect-non-literal-require
      const mod = require(path.join(actionsDir, file));
      for (const [exportName, fn] of Object.entries(mod)) {
        if (typeof fn !== 'function') continue;
        const fullName = `${file.replace(/\.ts$/, '')}.${exportName}`;
        let enforces = false;
        try {
          const result = await (fn as () => Promise<unknown>)();
          enforces =
            result !== null &&
            typeof result === 'object' &&
            (result as { success?: boolean }).success === false &&
            (result as { error?: string }).error === UNAUTHORIZED_ERROR;
        } catch {
          // An action that throws instead of returning the { success: false }
          // envelope fails the contract: callers must never have to catch an
          // authorization error, they only ever inspect the returned shape.
          enforces = false;
        }
        if (!enforces) {
          unguarded.push(fullName);
        }
      }
    }

    // The only action allowed to skip the guard is the first-run bootstrap action.
    expect(unguarded.sort()).toEqual([...BOOTSTRAP_ACTIONS].sort());
    // No action reached the database: the guard runs before any query.
    expect(mockPrismaCalls).toEqual([]);
  });
});