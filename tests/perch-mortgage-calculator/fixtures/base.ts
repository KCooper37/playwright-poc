import { test as base } from '@playwright/test';
import { PerchCalculatorPage } from '../pages/PerchCalculatorPage';

/**
 * Custom fixtures for Perch calculator tests.
 *
 * Unlike the php-mortgage-app tests, there is no database or API client here —
 * this is a third-party public site. The fixture purely initializes the POM.
 *
 * In a real-world scenario, you might add:
 *   - An analytics intercept fixture (to assert GTM/GA events fire on calculate)
 *   - A cookie consent fixture (to dismiss banners)
 *   - A network mocking fixture (to stub the embed widget API for offline tests)
 */
type PerchFixtures = {
    perchCalculator: PerchCalculatorPage;
};

export const test = base.extend<PerchFixtures>({
    perchCalculator: async ({ page }, use) => {
        const calculator = new PerchCalculatorPage(page);
        await use(calculator);
    },
});

export { expect } from '@playwright/test';
