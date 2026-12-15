/**
 * Unwraps the envelope returned by the server actions in `src/app/actions`.
 *
 * Every action returns either `{ success: true, <domainKey>: payload }` or
 * `{ success: false, error }`. This helper pulls the named key out of a
 * successful envelope and returns `fallback` when the action failed (or the
 * key is absent), so callers never have to re-check the envelope shape.
 *
 * The payload type is derived from the result type itself, so the returned
 * value carries the same element type the action produced (minus `undefined`).
 *
 * @example
 * const organizations = unwrapResult(await getOrganizations(), 'organizations', []);
 */
export function unwrapResult<T extends { success: boolean }, K extends keyof T & string>(
  result: T,
  key: K,
  fallback: NonNullable<T[K]>
): NonNullable<T[K]> {
  if (!result.success) {
    return fallback;
  }
  // `key` is constrained to `keyof T`, so the lookup is type-safe, not user input.
  // eslint-disable-next-line security/detect-object-injection
  return result[key] ?? fallback;
}