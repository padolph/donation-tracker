import { calculateTaxSavings } from '../resolver';

describe('Calculator Strategy Resolver', () => {
  const input = {
    estimatedAGI: 100000,
    marginalTaxRate: 0.32,
    itemsTotal: 1000,
    cashTotal: 1000,
    assetsTotal: 0,
  };

  it('routes to 2026 calculator for 2026 tax year', () => {
    // 2026 calculation: Floor = 500. Total giving = 2000.
    // Savings = (2000 - 500) * 0.32 = 480. State should be active.
    const result = calculateTaxSavings(2026, input);
    expect(result.state).toBe('active');
    expect(result.taxSavings).toBe(480);
  });

  it('routes to the OBBBA calculator for tax years after 2026', () => {
    const result = calculateTaxSavings(2027, input);
    expect(result.state).toBe('active');
    expect(result.taxSavings).toBe(480);
  });

  it('routes to default calculator for tax years before 2026', () => {
    // Fallback: 2000 * 0.32 = 640. State should be default.
    const result = calculateTaxSavings(2025, input);
    expect(result.state).toBe('default');
    expect(result.taxSavings).toBe(640);

    // Pre-2026 years have no OBBBA limits, so the room/floor fields are
    // undefined and the UI renders the non-OBBBA helper text instead.
    expect(result.floor).toBeUndefined();
    expect(result.floorRemaining).toBeUndefined();
    expect(result.allowedContributionsRemaining).toBeUndefined();
    expect(result.cashRoomRemaining).toBeUndefined();
    expect(result.physicalRoomRemaining).toBeUndefined();
    expect(result.assetRoomRemaining).toBeUndefined();
  });

  it('handles year passed as a string', () => {
    const result = calculateTaxSavings('2026', input);
    expect(result.state).toBe('active');
    expect(result.taxSavings).toBe(480);

    expect(calculateTaxSavings('2030', input).state).toBe('active');
    expect(calculateTaxSavings('2025', input).state).toBe('default');
  });
});
