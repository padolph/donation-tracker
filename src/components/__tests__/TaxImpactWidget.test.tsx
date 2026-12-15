import React from 'react';
import { render, screen } from '@testing-library/react';
import TaxImpactWidget from '../TaxImpactWidget';

describe('TaxImpactWidget', () => {
  it('renders default state correctly for non-2026 years', () => {
    render(<TaxImpactWidget taxSavings={544.16} marginalTaxRate={0.32} year={2025} calculationState="default" />);

    expect(screen.getByText('$544.16')).toBeInTheDocument();
    expect(screen.getByText(/32(\.0)?%/)).toBeInTheDocument();
    expect(screen.getByText(/You can adjust this in the settings/i)).toBeInTheDocument();
  });

  it('does not render the room breakdown for a pre-2026 year with default state', () => {
    render(
      <TaxImpactWidget
        taxSavings={640}
        marginalTaxRate={0.32}
        year={2025}
        calculationState="default"
        cashRoomRemaining={59000}
        physicalRoomRemaining={49000}
        assetRoomRemaining={30000}
      />
    );

    // The room breakdown only renders for OBBBA years (>= 2026) with an
    // active or maxed state, so none of its labels appear for 2025/default.
    expect(screen.queryByText('Cash Room Remaining:')).not.toBeInTheDocument();
    expect(screen.queryByText('Physical Items Room Remaining:')).not.toBeInTheDocument();
    expect(screen.queryByText('Stock/Asset Room Remaining:')).not.toBeInTheDocument();
    expect(screen.queryByText(/within statutory/i)).not.toBeInTheDocument();

    // The savings figure and the non-OBBBA helper text still render.
    expect(screen.getByText('$640.00')).toBeInTheDocument();
    expect(screen.getByText(/You can adjust this in the settings/i)).toBeInTheDocument();
  });

  it('renders State 1 correctly (Below the Floor)', () => {
    render(
      <TaxImpactWidget
        taxSavings={0}
        marginalTaxRate={0.32}
        year={2026}
        calculationState="below_floor"
        floor={500}
        floorRemaining={100}
        cashTotal={400}
        itemsTotal={0}
        assetsTotal={0}
        estimatedAGI={100000}
      />
    );

    expect(screen.getByText('$0.00')).toBeInTheDocument();
    expect(screen.getByText(/You are/)).toBeInTheDocument();
    expect(screen.getAllByText(/\$100.00/)[0]).toBeInTheDocument();
    expect(screen.getByText(/away from clearing your statutory AGI-based floor \(0\.5%, or/)).toBeInTheDocument();
    expect(screen.getAllByText(/\$500.00/)[0]).toBeInTheDocument();

    // Verify floor progress details
    expect(screen.getByText('Deduction Floor Progress:')).toBeInTheDocument();
    expect(screen.getByText('$400.00 / $500.00')).toBeInTheDocument();
    expect(screen.getByText('Donate another $100.00 to unlock tax savings')).toBeInTheDocument();
  });

  it('renders State 2 correctly (Active Zone)', () => {
    render(
      <TaxImpactWidget
        taxSavings={800}
        marginalTaxRate={0.32}
        year={2026}
        calculationState="active"
        allowedContributionsRemaining={87000}
      />
    );

    expect(screen.getByText('$800.00')).toBeInTheDocument();
    expect(screen.getByText(/actively saving you money/i)).toBeInTheDocument();
  });

  it('renders State 3 correctly (Maximized Ceiling)', () => {
    render(
      <TaxImpactWidget
        taxSavings={28640}
        marginalTaxRate={0.32}
        year={2026}
        calculationState="max_ceiling"
      />
    );

    expect(screen.getByText('$28,640.00')).toBeInTheDocument();
    expect(screen.getByText(/fully maximized your allowable 2026 deductions/i)).toBeInTheDocument();
  });

  it('renders OBBBA states for tax years after 2026 using that year', () => {
    render(
      <TaxImpactWidget
        taxSavings={19200}
        marginalTaxRate={0.32}
        year={2027}
        calculationState="max_ceiling"
      />
    );

    expect(screen.getByText(/fully maximized your allowable 2027 deductions/i)).toBeInTheDocument();
  });

  it('renders the link to settings page with "Adjust Tax Settings" text', () => {
    render(<TaxImpactWidget taxSavings={544.16} marginalTaxRate={0.32} year={2025} calculationState="default" />);
    
    const link = screen.getByRole('link', { name: /Adjust Tax Settings/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/settings');
  });

  it('renders cascading remaining capacity indicators and handles maximized warnings when year is 2026', () => {
    render(
      <TaxImpactWidget
        taxSavings={800}
        marginalTaxRate={0.32}
        year={2026}
        calculationState="active"
        allowedContributionsRemaining={79000}
        cashRoomRemaining={0}
        physicalRoomRemaining={49000}
        assetRoomRemaining={30000}
      />
    );

    // Verify main labels
    expect(screen.getByText('Cash Room Remaining:')).toBeInTheDocument();
    expect(screen.getByText('Physical Items Room Remaining:')).toBeInTheDocument();
    expect(screen.getByText('Stock/Asset Room Remaining:')).toBeInTheDocument();

    // Verify warning for Cash Room ($0 remaining)
    expect(screen.getByText('Maximized (Excess will trigger a 5-year tax carryover)')).toBeInTheDocument();

    // Verify values for Physical and Stock Room
    expect(screen.getByText('$49,000.00')).toBeInTheDocument();
    expect(screen.getByText('$30,000.00')).toBeInTheDocument();
  });
});
