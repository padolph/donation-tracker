import { defaultCalculator } from '../default';
import { CalculationInput } from '../types';

describe('defaultCalculator (pre-2026 fallback)', () => {
  const input: CalculationInput = {
    estimatedAGI: 100000,
    marginalTaxRate: 0.32,
    itemsTotal: 1000,
    cashTotal: 1000,
    assetsTotal: 0,
  };

  it('returns the exact result for a known input', () => {
    // Total giving = items 1000 + cash 1000 + assets 0 = 2000.
    // Savings = 2000 * 0.32 = 640.
    const result = defaultCalculator.calculate(input);

    expect(result.taxSavings).toBe(640);
    expect(result.state).toBe('default');
    expect(result.marginalTaxRate).toBe(0.32);
    expect(result.estimatedAGI).toBe(100000);
  });

  it('leaves every OBBBA room field undefined', () => {
    const result = defaultCalculator.calculate(input);

    expect(result.floor).toBeUndefined();
    expect(result.floorRemaining).toBeUndefined();
    expect(result.allowedContributionsRemaining).toBeUndefined();
    expect(result.cashRoomRemaining).toBeUndefined();
    expect(result.physicalRoomRemaining).toBeUndefined();
    expect(result.assetRoomRemaining).toBeUndefined();
  });

  it('returns only the pre-OBBBA keys (no room fields)', () => {
    const result = defaultCalculator.calculate(input);

    expect(Object.keys(result).sort()).toEqual([
      'estimatedAGI',
      'marginalTaxRate',
      'state',
      'taxSavings',
    ]);
  });

  it('returns zero savings when nothing is donated', () => {
    const result = defaultCalculator.calculate({
      estimatedAGI: 0,
      marginalTaxRate: 0.32,
      itemsTotal: 0,
      cashTotal: 0,
      assetsTotal: 0,
    });

    expect(result.taxSavings).toBe(0);
    expect(result.state).toBe('default');
  });

  it('scales savings linearly with the marginal rate', () => {
    // Total giving = 500 + 500 + 0 = 1000; savings = 1000 * 0.25 = 250.
    const result = defaultCalculator.calculate({
      estimatedAGI: 50000,
      marginalTaxRate: 0.25,
      itemsTotal: 500,
      cashTotal: 500,
      assetsTotal: 0,
    });

    expect(result.taxSavings).toBe(250);
    expect(result.state).toBe('default');
    expect(result.marginalTaxRate).toBe(0.25);
    expect(result.estimatedAGI).toBe(50000);
  });
});