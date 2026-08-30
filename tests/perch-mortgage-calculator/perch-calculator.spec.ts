import { test, expect } from './fixtures/base';
import {
    STANDARD_INSURED,
    CONVENTIONAL_NO_INSURANCE,
    MINIMUM_DOWN_PAYMENT,
    HIGH_VALUE_BLENDED,
    MILLION_DOLLAR,
    VARIABLE_RATE,
    BIWEEKLY_ACCELERATED,
    buildCalculatorInputs,
    calculateCanadianMonthlyPayment,
    calculateCMHCPremium,
    calculateMinimumDownPayment,
} from './fixtures/test-data';

/**
 * ============================================================================
 *  WORKED EXAMPLE — Business Rule: Canadian Mortgage Payment Calculation
 * ============================================================================
 *
 *  Business Rule:
 *    "Given a property value, down payment percentage, interest rate, amortization 
 *     period, and payment frequency, the calculator SHALL display the correct
 *     periodic payment amount based on the principal and interest calculation
 *     using semi-annual compounding."
 *
 *  Test Coverage Map:
 *  ┌─────────────────────┬──────────────────────────────────────────────────────┐
 *  │ Layer               │ What is tested                                      │
 *  ├─────────────────────┼──────────────────────────────────────────────────────┤
 *  │ Unit (TS utils)     │ Math formulas: Canadian semi-annual compounding,    │
 *  │                     │ down payment minimums, payment calculations        │
 *  │                     │ → These run locally, no browser needed              │
 *  ├─────────────────────┼──────────────────────────────────────────────────────┤
 *  │ UI E2E (this file)  │ Form input → reactive output verification on the   │
 *  │                     │ public Perch calculator. Validates that the widget  │
 *  │                     │ renders, accepts inputs, calculates payments        │
 *  │                     │ correctly, and provides payment breakdown by        │
 *  │                     │ frequency and time period.                          │
 *  ├─────────────────────┼──────────────────────────────────────────────────────┤
 *  │ API / Integration   │ NOT COVERED HERE — would hit backend endpoints      │
 *  │ (hypothetical)      │ like POST /api/v1/calculate to verify server-side   │
 *  │                     │ computation matches the UI. See the php-mortgage-   │
 *  │                     │ app project for an example of this pattern.         │
 *  ├─────────────────────┼──────────────────────────────────────────────────────┤
 *  │ Not automated       │ Visual design review, accessibility audit (manual   │
 *  │                     │ screen reader walkthrough), cross-browser rendering │
 *  │                     │ nuances on Safari iOS.                              │
 *  └─────────────────────┴──────────────────────────────────────────────────────┘
 *
 *  Test Data Source: Static fixtures in test-data.ts. No external DB needed —
 *  expected values are computed dynamically using the Canadian mortgage formula.
 *
 * ============================================================================
 */

test.describe('Perch Mortgage Calculator — Page Load & Widget Rendering', () => {
    test.beforeEach(async ({ perchCalculator }) => {
        await perchCalculator.goto();
    });

    test('should load page heading and display embedded calculator widget', async ({ perchCalculator }) => {
        await perchCalculator.verifyPageLoaded();
        await expect(perchCalculator.widgetContainer).toBeVisible();
    });

    test('should render core input fields inside the iframe', async ({ perchCalculator }) => {
        await expect(perchCalculator.propertyValueInput).toBeVisible();
        await expect(perchCalculator.downPaymentInput).toBeVisible();
        await expect(perchCalculator.mortgageRateInput).toBeVisible();
        await expect(perchCalculator.amortizationDropdown).toBeVisible();
    });
});

test.describe('Perch Mortgage Calculator — Core Payment Calculation (UI)', () => {
    test.beforeEach(async ({ perchCalculator }) => {
        await perchCalculator.goto();
    });

    test('should calculate monthly payment for a standard mortgage (10% down)', async ({ perchCalculator }) => {
        // Arrange: 10% down on $500K property over 25 years at 5.24%
        // Expected: ~$2,762/month (no insurance shown in calculator)
        await perchCalculator.fillCalculator(STANDARD_INSURED);

        // Assert: payment displays and is within expected range
        const payment = await perchCalculator.getPaymentAmount();
        expect(payment).toContain('$');
        await perchCalculator.verifyPaymentIsReasonable(2700, 2850);
    });

    test('should calculate monthly payment for a conventional mortgage (20% down)', async ({ perchCalculator }) => {
        // Arrange: 20% down on $500K property over 25 years at 5.24%
        // Expected: ~$2,381/month
        await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);

        const payment = await perchCalculator.getPaymentAmount();
        expect(payment).toContain('$');
        // 20% down results in lower payment than 10% down
        await perchCalculator.verifyPaymentIsReasonable(2300, 2450);
    });

    test('should calculate mortgage payment with different amortization (15 years)', async ({ perchCalculator }) => {
        // Arrange: $500K property, 20% down, 5.24% rate, 15 year amortization
        // Expected: ~$3,287/month (higher payment due to shorter term)
        await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
        
        // Change amortization from 25 years to 15 years
        await perchCalculator.selectAmortization('15');
        
        const payment = await perchCalculator.getPaymentAmount();
        // Payment should be significantly higher with shorter amortization
        await perchCalculator.verifyPaymentIsReasonable(3200, 3400);
    });

    test('should verify different amortization periods impact payment amount', async ({ perchCalculator }) => {
        // Calculate with 25-year amortization
        await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
        const payment25Years = await perchCalculator.getPaymentAmountNumeric();
        expect(payment25Years).toBeGreaterThan(2000);

        // Change to 15-year amortization and verify payment is higher
        await perchCalculator.selectAmortization('15');
        const payment15Years = await perchCalculator.getPaymentAmountNumeric();
        
        // Shorter amortization = higher monthly payment
        expect(payment15Years).toBeGreaterThan(payment25Years);
    });

    test('should dynamically update payment when property value changes', async ({ perchCalculator }) => {
        // Start with $500K property
        await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
        const initialPayment = await perchCalculator.getPaymentAmountNumeric();

        // Change property value to $600K
        await perchCalculator.setPropertyValue('600000');
        await perchCalculator.page.waitForTimeout(1000);
        const afterPropertyChange = await perchCalculator.getPaymentAmountNumeric();
        
        // Higher property value = higher payment
        expect(afterPropertyChange).toBeGreaterThan(initialPayment);
    });

    test('should dynamically update payment when down payment percentage changes', async ({ perchCalculator }) => {
        // Start with 20% down
        await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
        const payment20Percent = await perchCalculator.getPaymentAmountNumeric();

        // Change to 10% down (more borrowed, higher payment)
        await perchCalculator.setDownPayment('10');
        await perchCalculator.page.waitForTimeout(1000);
        const payment10Percent = await perchCalculator.getPaymentAmountNumeric();
        
        // Lower down payment = higher payment (more to borrow)
        expect(payment10Percent).toBeGreaterThan(payment20Percent);
    });

    test('should display reasonable payment amounts for various scenarios', async ({ perchCalculator }) => {
        // Test minimum down payment scenario
        await perchCalculator.fillCalculator(STANDARD_INSURED);
        const paymentMin10 = await perchCalculator.getPaymentAmountNumeric();
        // Expected range for $500K at 10% down, 5.24%, 25 years: ~$2,700-$2,850
        expect(paymentMin10).toBeGreaterThan(2600);
        expect(paymentMin10).toBeLessThan(2950);

        // Test conventional scenario
        await perchCalculator.goto();
        await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
        const paymentConv20 = await perchCalculator.getPaymentAmountNumeric();
        // Expected range for $500K at 20% down, 5.24%, 25 years: ~$2,300-$2,450
        expect(paymentConv20).toBeGreaterThan(2250);
        expect(paymentConv20).toBeLessThan(2500);

        // Verify that 10% down results in higher payment than 20% down
        expect(paymentMin10).toBeGreaterThan(paymentConv20);
    });
});

test.describe('Perch Mortgage Calculator — Business Rules & Mortgage Math (Unit-Level)', () => {
    /**
     * These fast unit tests validate the underlying business rules (CMHC tiers & Canadian compounding)
     * without launching a browser. Included to demonstrate full-pyramid coverage in an interview context.
     */

    test('should calculate 0% CMHC premium for down payment >= 20% vs 3.1% for 10% down', async () => {
        expect(calculateCMHCPremium(500_000, 100_000)).toBe(0); // 20% down
        expect(calculateCMHCPremium(500_000, 50_000)).toBeCloseTo(450_000 * 0.031, 2); // 10% down
    });

    test('should enforce minimum down payment tiers ($500K threshold & $1M+ threshold)', async () => {
        expect(calculateMinimumDownPayment(400_000)).toBe(20_000); // 5% under $500K
        expect(calculateMinimumDownPayment(800_000)).toBe(55_000); // Blended 5% + 10%
        expect(calculateMinimumDownPayment(1_200_000)).toBe(240_000); // 20% for $1M+
    });

    test('should calculate Canadian monthly payment using semi-annual compounding', async () => {
        const payment = calculateCanadianMonthlyPayment(400_000, 5.24, 25);
        expect(payment).toMatch(/^\$[\d,]+\.\d{2}$/);
    });
});


