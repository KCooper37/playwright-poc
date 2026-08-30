import { CalculatorInputs } from '../pages/PerchCalculatorPage';

/**
 * ============================================================
 * BUSINESS RULE UNDER TEST:
 * ============================================================
 * Canadian Mortgage Default Insurance (CMHC Insurance)
 *
 * "If a borrower's down payment is less than 20% of the property
 * value, Mortgage Default Insurance is required. The insurance
 * premium is calculated as a percentage of the mortgage amount
 * (property value minus down payment) and is added to the total
 * mortgage balance."
 *
 * Premium schedule (CMHC):
 *   Down Payment %    | Insurance Premium %
 *   5% – 9.99%       | 4.00%
 *   10% – 14.99%     | 3.10%
 *   15% – 19.99%     | 2.80%
 *   20%+             | 0.00% (no insurance required)
 *
 * Additionally:
 *   - Minimum down payment on first $500K is 5%
 *   - On any portion above $500K (up to $999,999), minimum is 10%
 *   - Properties $1M+ require 20% minimum down payment
 *
 * NOTE: The Perch calculator input expects DOWN PAYMENT AS A PERCENTAGE,
 * not a dollar amount. E.g., enter "10" for 10% down, not "50000".
 * ============================================================
 */

// ─── Canonical test data presets ──────────────────────────────

/** Standard insured mortgage: 10% down on a $500K property */
export const STANDARD_INSURED: CalculatorInputs = {
    propertyValue: '500000',
    downPayment: '10',  // 10% down
    mortgageRate: '5.24',
    amortization: '25',
    rateType: 'Fixed',
    paymentFrequency: 'Monthly',
};

/** 20% down payment — no insurance required */
export const CONVENTIONAL_NO_INSURANCE: CalculatorInputs = {
    propertyValue: '500000',
    downPayment: '20',  // 20% down
    mortgageRate: '5.24',
    amortization: '25',
    rateType: 'Fixed',
    paymentFrequency: 'Monthly',
};

/** Minimum down payment (5%) on a $400K property */
export const MINIMUM_DOWN_PAYMENT: CalculatorInputs = {
    propertyValue: '400000',
    downPayment: '5',  // 5% down
    mortgageRate: '5.24',
    amortization: '25',
    rateType: 'Fixed',
    paymentFrequency: 'Monthly',
};

/** High-value property ($800K) with blended minimum down payment */
export const HIGH_VALUE_BLENDED: CalculatorInputs = {
    propertyValue: '800000',
    downPayment: '10',  // 10% down (minimum for portion over $500K)
    mortgageRate: '5.24',
    amortization: '25',
    rateType: 'Fixed',
    paymentFrequency: 'Monthly',
};

/** Million-dollar property requiring 20% minimum down */
export const MILLION_DOLLAR: CalculatorInputs = {
    propertyValue: '1000000',
    downPayment: '20',  // 20% down (required for $1M+)
    mortgageRate: '5.24',
    amortization: '25',
    rateType: 'Fixed',
    paymentFrequency: 'Monthly',
};

/** Variable rate mortgage for comparison tests */
export const VARIABLE_RATE: CalculatorInputs = {
    propertyValue: '500000',
    downPayment: '20',  // 20% down
    mortgageRate: '4.90',
    amortization: '25',
    rateType: 'Variable',
    paymentFrequency: 'Monthly',
};

/** Bi-weekly accelerated payments for frequency tests */
export const BIWEEKLY_ACCELERATED: CalculatorInputs = {
    propertyValue: '500000',
    downPayment: '20',  // 20% down
    mortgageRate: '5.24',
    amortization: '25',
    rateType: 'Fixed',
    paymentFrequency: 'Bi-weekly',
};

// ─── Builder for custom scenarios ─────────────────────────────

/**
 * Creates a CalculatorInputs object with sensible defaults, overridden
 * by any properties passed in. Useful for data-driven / parameterized tests.
 */
export function buildCalculatorInputs(overrides: Partial<CalculatorInputs> = {}): CalculatorInputs {
    return {
        ...CONVENTIONAL_NO_INSURANCE,
        ...overrides,
    };
}

// ─── Canadian mortgage math utilities ─────────────────────────

/**
 * Calculate the CMHC insurance premium based on Loan-to-Value ratio.
 * Returns the premium in dollars.
 */
export function calculateCMHCPremium(propertyValue: number, downPayment: number): number {
    const ltv = ((propertyValue - downPayment) / propertyValue) * 100;
    const mortgageAmount = propertyValue - downPayment;

    if (ltv <= 80) return 0; // 20%+ down = no insurance
    if (ltv <= 85) return mortgageAmount * 0.028; // 15–19.99%
    if (ltv <= 90) return mortgageAmount * 0.031; // 10–14.99%
    return mortgageAmount * 0.04; // 5–9.99%
}

/**
 * Calculate the expected monthly payment using the Canadian mortgage formula.
 *
 * Canadian mortgages use semi-annual compounding (even for monthly payments).
 * Effective monthly rate = (1 + annual_rate/2)^(1/6) - 1
 *
 * This is the key difference from US mortgages which compound monthly.
 */
export function calculateCanadianMonthlyPayment(
    principal: number,
    annualRate: number,
    amortizationYears: number
): string {
    if (principal <= 0) return '$0.00';

    // Canadian semi-annual compounding → effective monthly rate
    const semiAnnualRate = annualRate / 100 / 2;
    const effectiveMonthlyRate = Math.pow(1 + semiAnnualRate, 1 / 6) - 1;
    const numberOfPayments = amortizationYears * 12;

    let monthlyPayment: number;

    if (effectiveMonthlyRate > 0) {
        monthlyPayment =
            principal *
            (effectiveMonthlyRate * Math.pow(1 + effectiveMonthlyRate, numberOfPayments)) /
            (Math.pow(1 + effectiveMonthlyRate, numberOfPayments) - 1);
    } else {
        monthlyPayment = principal / numberOfPayments;
    }

    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD',
    }).format(monthlyPayment);
}

/**
 * Calculate the minimum required down payment for a Canadian property.
 *   - First $500K: 5%
 *   - $500K–$999,999 (portion above $500K): 10%
 *   - $1M+: 20%
 */
export function calculateMinimumDownPayment(propertyValue: number): number {
    if (propertyValue >= 1_000_000) {
        return propertyValue * 0.20;
    }
    if (propertyValue <= 500_000) {
        return propertyValue * 0.05;
    }
    // Blended: 5% on first $500K + 10% on remainder
    return 500_000 * 0.05 + (propertyValue - 500_000) * 0.10;
}
