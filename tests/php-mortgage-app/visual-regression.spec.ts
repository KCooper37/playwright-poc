import { test, expect } from './fixtures/base';

test.describe.skip('Visual Regression Layout Tests', () => {
    test('should match visual layout baseline screenshot of calculator page', async ({ page, calculatorPage, browserName, isMobile }) => {
        test.skip(browserName !== 'chromium' || isMobile, 'Visual regression baselines are only generated for Desktop Chromium to avoid font-rendering mismatches across browsers.');

        await test.step('Navigate to calculator page', async () => {
            await calculatorPage.goto();
        });

        await test.step('Assert pixel-by-pixel match against baseline image', async () => {
            await expect(page).toHaveScreenshot('calculator-form-baseline.png', {
                maxDiffPixelRatio: 0.05
            });
        });
    });

    test('should match visual baseline with validation error displayed', async ({ page, calculatorPage, browserName, isMobile }) => {
        test.skip(browserName !== 'chromium' || isMobile, 'Visual regression baselines are only generated for Desktop Chromium.');
        await calculatorPage.goto();
        await calculatorPage.propertyValueInput.fill('100000');
        await calculatorPage.downPaymentInput.fill('200000'); // Triggers error
        await calculatorPage.interestRateInput.fill('5');
        await calculatorPage.amortizationInput.fill('25');
        await calculatorPage.calculateBtn.click();
        
        await expect(calculatorPage.resultContainer).toHaveClass(/error/);
        await expect(page).toHaveScreenshot('calculator-form-error-baseline.png', { maxDiffPixelRatio: 0.05 });
    });
});
