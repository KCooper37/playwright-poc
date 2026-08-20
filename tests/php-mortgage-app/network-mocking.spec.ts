import { test, expect } from './fixtures/base';

test.describe('Network Interception & Mocking Tests', () => {
    test('should handle 500 Internal Server Error gracefully without crashing UI', async ({ page, calculatorPage }) => {
        await test.step('Mock /calculate endpoint with 500 error response', async () => {
            await page.route('/mortgage-deals/calculate', async route => {
                await route.fulfill({
                    status: 500,
                    contentType: 'application/json',
                    body: JSON.stringify({ message: 'Internal Server Error' })
                });
            });
        });

        await test.step('Submit form and verify UI error state', async () => {
            await calculatorPage.goto();
            await calculatorPage.fillForm(500000, 100000, 5, 25);
            await calculatorPage.verifyValidationError('Internal Server Error');
        });
    });

    test('should render custom mocked calculation payload independently of backend logic', async ({ page, calculatorPage }) => {
        await test.step('Mock /calculate endpoint with custom stubbed payload', async () => {
            await page.route('/mortgage-deals/calculate', async route => {
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({ status: 'success', monthly_payment: 9999999.00, deal_id: 999 })
                });
            });
        });

        await test.step('Submit form and verify UI displays mocked value', async () => {
            await calculatorPage.goto();
            await calculatorPage.fillForm(500000, 100000, 5, 25);
            await calculatorPage.verifyMonthlyPayment('$9,999,999.00');
        });
    });
});
