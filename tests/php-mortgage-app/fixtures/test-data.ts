import { DealData } from '../pages/CalculatorPage';

export const STANDARD_DEAL: DealData = {
    propertyValue: 500000,
    downPayment: 100000,
    interestRate: 5.0,
    amortizationYears: 25
};

export const STARTER_HOME_DEAL: DealData = {
    propertyValue: 350000,
    downPayment: 70000,
    interestRate: 4.8,
    amortizationYears: 25
};

export const LUXURY_ESTATE_DEAL: DealData = {
    propertyValue: 1200000,
    downPayment: 300000,
    interestRate: 5.25,
    amortizationYears: 30
};

export const INVALID_DOWN_PAYMENT_DEAL: DealData = {
    propertyValue: 100000,
    downPayment: 150000,
    interestRate: 5.0,
    amortizationYears: 25
};

/**
 * Builder utility for creating custom test data objects with sensible defaults
 */
export function buildDealData(overrides: Partial<DealData> = {}): DealData {
    return {
        ...STANDARD_DEAL,
        ...overrides
    };
}
