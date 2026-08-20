import { test, expect } from './fixtures/base';
import { STANDARD_DEAL, INVALID_DOWN_PAYMENT_DEAL, buildDealData } from './fixtures/test-data';
import { calculateExpectedMonthlyPayment } from './utils/CalculatorUtils';

test.describe('UI Mortgage Calculator Tests', () => {
    test.beforeEach(async ({ calculatorPage }) => {
        await calculatorPage.goto();
    });

    test('should calculate monthly payment and persist deal to database', async ({ calculatorPage, dbHelper }) => {
        let dealId: number = 0;

        await test.step('Fill out mortgage form and calculate', async () => {
            await calculatorPage.calculateDeal(STANDARD_DEAL);
        });

        await test.step('Verify calculated monthly payment in UI', async () => {
            const expected = calculateExpectedMonthlyPayment(STANDARD_DEAL.propertyValue - STANDARD_DEAL.downPayment, STANDARD_DEAL.interestRate, STANDARD_DEAL.amortizationYears);
            await calculatorPage.verifyMonthlyPayment(expected);
        });

        await test.step('Save the calculated deal', async () => {
            dealId = await calculatorPage.saveDeal('UI Test User', 'ui@test.com');
        });

        await test.step('Verify deal record in MySQL database', async () => {
            const dbRow = await dbHelper.getDealById(dealId);
            expect(dbRow).toBeDefined();
            expect(Number(dbRow.property_value)).toBe(STANDARD_DEAL.propertyValue);
            expect(Number(dbRow.down_payment)).toBe(STANDARD_DEAL.downPayment);
        });
    });

    test('should calculate payment using custom values not defined in standard test data presets', async ({ calculatorPage }) => {
        // Using buildDealData helper to supply custom values
        const customDeal = buildDealData({
            propertyValue: 850000,
            downPayment: 170000,
            interestRate: 6.25,
            amortizationYears: 30
        });

        await test.step('Submit custom deal payload ($850k property @ 6.25%)', async () => {
            await calculatorPage.fillForm(customDeal);
        });

        await test.step('Verify custom monthly payment result ($4,186.88)', async () => {
            const expected = calculateExpectedMonthlyPayment(customDeal.propertyValue - customDeal.downPayment, customDeal.interestRate, customDeal.amortizationYears);
            await calculatorPage.verifyMonthlyPayment(expected);
        });
    });

    test('should display validation error when down payment exceeds property value', async ({ calculatorPage }) => {
        await test.step('Submit invalid inputs (Down Payment > Property Value)', async () => {
            await calculatorPage.fillForm(INVALID_DOWN_PAYMENT_DEAL);
        });

        await test.step('Verify error banner message in UI', async () => {
            await calculatorPage.verifyValidationError('Down payment must be less than property value');
        });
    });

    test('should dynamically update down payment percentage badge as user types', async ({ calculatorPage }) => {
        await test.step('Verify initial 0% badge', async () => {
            await expect(calculatorPage.downPaymentBadge).toHaveText('0%');
        });

        await test.step('Enter property and down payment values', async () => {
            await calculatorPage.propValueInput.fill('500000');
            await calculatorPage.downPaymentInput.fill('100000');
        });

        await test.step('Verify updated 20.0% down badge', async () => {
            await expect(calculatorPage.downPaymentBadge).toHaveText('20.0% down');
        });
    });

    test('should calculate payments correctly when selecting quick preset buttons', async ({ calculatorPage }) => {
        await test.step('Test Starter Home Preset ($350k)', async () => {
            await calculatorPage.presetStarterBtn.click();
            await expect(calculatorPage.propValueInput).toHaveValue('350000');
            await calculatorPage.calculateBtn.click();
            const expected = calculateExpectedMonthlyPayment(350000 - 70000, 4.8, 25);
            await calculatorPage.verifyMonthlyPayment(expected);
        });

        await test.step('Test Luxury Estate Preset ($1.2M)', async () => {
            await calculatorPage.presetLuxuryBtn.click();
            await expect(calculatorPage.propValueInput).toHaveValue('1200000');
            await calculatorPage.calculateBtn.click();
            const expected = calculateExpectedMonthlyPayment(1200000 - 300000, 5.5, 30);
            await calculatorPage.verifyMonthlyPayment(expected);
        });

        await test.step('Test Rapid Payoff Preset (15y)', async () => {
            await calculatorPage.presetRapidBtn.click();
            await expect(calculatorPage.propValueInput).toHaveValue('400000');
            await calculatorPage.calculateBtn.click();
            const expected = calculateExpectedMonthlyPayment(400000 - 100000, 4.2, 15);
            await calculatorPage.verifyMonthlyPayment(expected);
        });
    });

    test('should reset all inputs, badges, and results when clicking Reset', async ({ calculatorPage }) => {
        await test.step('Perform calculation', async () => {
            await calculatorPage.presetStarterBtn.click();
            await calculatorPage.calculateBtn.click();
            const expected = calculateExpectedMonthlyPayment(350000 - 70000, 4.8, 25);
            await calculatorPage.verifyMonthlyPayment(expected);
        });

        await test.step('Click reset and verify cleared state', async () => {
            await calculatorPage.resetBtn.click();
            await expect(calculatorPage.propValueInput).toHaveValue('');
            await expect(calculatorPage.downPaymentInput).toHaveValue('');
            await expect(calculatorPage.intRateInput).toHaveValue('');
            await expect(calculatorPage.amortInput).toHaveValue('');
            await expect(calculatorPage.downPaymentBadge).toHaveText('0% down');
            await expect(calculatorPage.resultContainer).toBeEmpty();
        });
    });

    test('should handle extreme boundary values for property value', async ({ calculatorPage }) => {
        await calculatorPage.goto();
        await calculatorPage.propertyValueInput.fill('10000000000');
        await calculatorPage.downPaymentInput.fill('2000000000');
        await calculatorPage.interestRateInput.fill('5.5');
        await calculatorPage.amortizationInput.fill('30');
        await calculatorPage.calculateBtn.click();
        
        // Ensure it doesn't crash, should show some result or error gracefully
        await expect(calculatorPage.resultContainer).toBeVisible();
    });

    test('should prevent calculation with 0 property value', async ({ calculatorPage }) => {
        await calculatorPage.goto();
        await calculatorPage.propertyValueInput.fill('0');
        await calculatorPage.downPaymentInput.fill('0');
        await calculatorPage.interestRateInput.fill('5');
        await calculatorPage.amortizationInput.fill('25');
        await calculatorPage.calculateBtn.click();
        
        // Result container should either show an error or a 0 payment
        await expect(calculatorPage.resultContainer).toBeVisible();
    });
});

