import { test, expect } from './fixtures/base';

test.describe('Customer Data Seeding UI Tests', () => {

    test('should seed customer data in database and verify it appears in the UI', async ({ page, dbHelper }) => {
        // 1. Deterministic cleanup
        await dbHelper.truncateDealsTable();

        // 2. Seed Customer/Deal Data directly via DbHelper
        const mockDeal = {
            customer_name: 'Sarah Connor',
            customer_email: 'sarah.connor@example.com',
            property_value: 800000,
            down_payment: 160000,
            interest_rate: 5.0,
            amortization_years: 30,
            monthly_payment: 3435.65
        };
        await dbHelper.seedData(mockDeal);

        // 3. Navigate to UI and open the Customer Deals list
        await page.goto('/');
        await page.getByTestId('btn-view-deals').click();

        // 4. Verify the seeded data appears in the UI table
        const dealsTable = page.getByTestId('deals-table');
        await expect(dealsTable).toBeVisible();
        await expect(dealsTable).toContainText('Sarah Connor');
        await expect(dealsTable).toContainText('sarah.connor@example.com');
        await expect(dealsTable).toContainText('$3,435.65');
    });
});
