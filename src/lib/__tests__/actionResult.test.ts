import { unwrapResult } from '../actionResult';

// Mirrors the shape the server actions infer: a `success` flag, an `error`
// string on failure, and a domain key that is `undefined` on the failure path.
interface OrgResult {
  success: boolean;
  error?: string;
  organizations?: { id: number; name: string }[];
}

interface CountResult {
  success: boolean;
  error?: string;
  count?: number;
}

describe('unwrapResult', () => {
  it('returns the domain payload on success', () => {
    const result: OrgResult = {
      success: true,
      organizations: [{ id: 1, name: 'Goodwill' }],
    };

    expect(unwrapResult(result, 'organizations', [])).toEqual([
      { id: 1, name: 'Goodwill' },
    ]);
  });

  it('returns the fallback when the action failed', () => {
    const result: OrgResult = {
      success: false,
      error: 'Unauthorized: Access denied.',
    };

    expect(unwrapResult(result, 'organizations', [])).toEqual([]);
  });

  it('returns the fallback when the success payload is absent', () => {
    const result: OrgResult = { success: true };

    expect(unwrapResult(result, 'organizations', [])).toEqual([]);
  });

  it('returns the fallback when the action failed even if a stray payload is present', () => {
    const result: OrgResult = {
      success: false,
      error: 'boom',
      organizations: [{ id: 1, name: 'Stray' }],
    };

    expect(unwrapResult(result, 'organizations', [])).toEqual([]);
  });

  it('preserves falsy-but-defined payloads instead of treating them as missing', () => {
    const result: CountResult = { success: true, count: 0 };

    expect(unwrapResult(result, 'count', 5)).toBe(0);
  });

  it('works with scalar payloads and returns the fallback on failure', () => {
    const result: CountResult = { success: false, error: 'boom' };

    expect(unwrapResult(result, 'count', 5)).toBe(5);
  });
});