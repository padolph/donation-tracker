/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Tests for the NextAuth configuration in src/auth.ts.
 *
 * The real next-auth package cannot be imported in Jest (it pulls in ESM that
 * this setup cannot load), so we mock it and capture the config object it
 * receives. These tests assert the secret wiring: the config must never contain
 * a hard-coded fallback secret. When AUTH_SECRET is unset the config carries no
 * secret, and Auth.js fails at request time instead of silently downgrading to
 * a key that is baked into the source.
 */

type AuthConfig = Record<string, unknown>;

interface AuthModuleShape {
  handlers: { GET: unknown; POST: unknown };
  auth: unknown;
  signIn: unknown;
  signOut: unknown;
}

// Module-level capture, mirroring the mockSession pattern used in the action
// tests: the mock records the config it receives so the assertions below can
// inspect the secret wiring without importing the real next-auth.
const mockCapturedConfigs: AuthConfig[] = [];

jest.mock("next-auth", () => ({
  __esModule: true,
  default: (config: AuthConfig): Record<string, unknown> => {
    mockCapturedConfigs.push(config);
    return {
      handlers: { GET: jest.fn(), POST: jest.fn() },
      auth: jest.fn(),
      signIn: jest.fn(),
      signOut: jest.fn(),
    };
  },
}));

jest.mock("next-auth/providers/credentials", () => ({
  __esModule: true,
  default: jest.fn(() => ({ id: "credentials", type: "credentials" })),
}));

const ORIGINAL_ENV = { ...process.env };

/** The most recent config object handed to NextAuth(). */
function lastCapturedConfig(): AuthConfig {
  return mockCapturedConfigs[mockCapturedConfigs.length - 1];
}

/** Re-evaluate src/auth.ts under the current env so it rebuilds its config. */
function reloadAuthModule(): AuthModuleShape {
  jest.resetModules();
  return require("../auth");
}

describe("NextAuth secret configuration", () => {
  beforeEach(() => {
    mockCapturedConfigs.length = 0;
    process.env = { ...ORIGINAL_ENV };
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it("passes the AUTH_SECRET environment value into the config when set", () => {
    process.env.AUTH_SECRET = "a".repeat(64);
    reloadAuthModule();
    expect(lastCapturedConfig().secret).toBe("a".repeat(64));
  });

  it("does not bake a hard-coded secret into the config when AUTH_SECRET is unset", () => {
    delete process.env.AUTH_SECRET;
    reloadAuthModule();
    const config = lastCapturedConfig();
    // The signing key must come only from the environment — never a source constant.
    expect(config.secret).toBeUndefined();
    expect(JSON.stringify(config)).not.toMatch(/development-fallback-secret/);
  });

  it("still exports the auth surface when the secret is missing (fails at request time, not load time)", () => {
    delete process.env.AUTH_SECRET;
    const mod = reloadAuthModule();
    expect(mod.handlers.GET).toBeDefined();
    expect(mod.handlers.POST).toBeDefined();
    expect(typeof mod.auth).toBe("function");
    expect(typeof mod.signIn).toBe("function");
    expect(typeof mod.signOut).toBe("function");
  });
});
