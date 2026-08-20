import { test as base } from '@playwright/test';
import { CalculatorPage } from '../pages/CalculatorPage';
import { DbHelper } from '../utils/DbHelper';
import { ApiClient } from '../utils/ApiClient';

type MyFixtures = {
    calculatorPage: CalculatorPage;
    dbHelper: DbHelper;
    apiClient: ApiClient;
    autoCleanDb: void;
};

export const test = base.extend<MyFixtures>({
    calculatorPage: async ({ page }, use) => {
        await use(new CalculatorPage(page));
    },
    dbHelper: async ({}, use) => {
        await use(new DbHelper());
    },
    apiClient: async ({ request }, use) => {
        await use(new ApiClient(request));
    },
    autoCleanDb: [async ({ dbHelper }, use) => {
        await dbHelper.truncateDealsTable();
        await use();
    }, { auto: true }]
});

export { expect } from '@playwright/test';
