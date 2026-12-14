import { hashPassword, verifyPassword } from '../crypto';

describe('crypto utilities', () => {
  describe('hashPassword and verifyPassword', () => {
    it('should securely hash and successfully verify a password', () => {
      const password = 'my_secure_password';
      const hash = hashPassword(password);

      expect(hash).toMatch(/^scrypt:[0-9a-f]+:[0-9a-f]+$/);
      expect(verifyPassword(password, hash)).toBe(true);
    });

    it('should fail verification for incorrect password', () => {
      const password = 'my_secure_password';
      const hash = hashPassword(password);

      expect(verifyPassword('wrong_password', hash)).toBe(false);
    });

    it('should strictly reject plaintext passwords', () => {
      const password = 'my_secure_password';
      // Stored value is plaintext, verifyPassword must return false (no plaintext fallback allowed)
      expect(verifyPassword(password, password)).toBe(false);
    });
  });

  describe('verifyPassword with malformed stored values', () => {
    // Fixed, well-formed salt segment so only the hash segment varies between cases.
    const SALT = 'b'.repeat(32);

    it('returns false without throwing when there are fewer than three segments', () => {
      // "scrypt:<salt>" has no hash segment to verify against.
      expect(verifyPassword('password', `scrypt:${SALT}`)).toBe(false);
    });

    it('returns false without throwing when there are more than three segments', () => {
      expect(verifyPassword('password', `scrypt:${SALT}:deadbeef:extra`)).toBe(false);
    });

    it('returns false without throwing for a stored hash that is too short', () => {
      // 32 hex characters is valid hex, but only a quarter of the 128 an scrypt
      // output of 64 bytes produces.
      const stored = `scrypt:${SALT}:${'a'.repeat(32)}`;
      expect(verifyPassword('password', stored)).toBe(false);
    });

    it('returns false without throwing for a stored hash with an odd number of hex characters', () => {
      // One character short of the 128-char scrypt output.
      const stored = `scrypt:${SALT}:${'a'.repeat(127)}`;
      expect(verifyPassword('password', stored)).toBe(false);
    });

    it('returns false without throwing for a stored hash with one extra trailing character', () => {
      // The full 128-char hash plus a single digit. A lenient hex parser would
      // drop the unpaired digit and wrongly report a match.
      const stored = `scrypt:${SALT}:${'a'.repeat(128)}a`;
      expect(verifyPassword('password', stored)).toBe(false);
    });

    it('returns false without throwing for a stored hash containing non-hex characters', () => {
      // Correct length, but 'z' is not a hex digit, so this can never be a match.
      const stored = `scrypt:${SALT}:${'z'.repeat(128)}`;
      expect(verifyPassword('password', stored)).toBe(false);
    });

    it('returns false without throwing for a stored hash with non-hex characters mixed in', () => {
      const stored = `scrypt:${SALT}:aaaa!bbb`;
      expect(verifyPassword('password', stored)).toBe(false);
    });
  });
});
