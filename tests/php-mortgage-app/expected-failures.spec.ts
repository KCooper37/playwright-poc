import { test, expect } from './fixtures/base';

test.describe('Expected Failure Demonstration Tests', () => {
    test.fail('should fail assertion when expecting incorrect payment calculation', async ({ calculatorPage }) => {
        await test.step('Navigate and perform calculation', async () => {
            await calculatorPage.goto();
            await calculatorPage.calculateDeal({
                propertyValue: 500000,
                downPayment: 100000,
                interestRate: 5,
                amortizationYears: 25
            });
        });

        await test.step('Assert incorrect payment amount ($1.00 instead of $2,338.36)', async () => {
            // Intentionally expecting wrong payment to show Playwright's test.fail() capability
            await calculatorPage.verifyMonthlyPayment('$1.00');
        });
    });
});
