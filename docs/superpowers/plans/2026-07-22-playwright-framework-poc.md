# Playwright Framework POC Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Playwright automation framework for the CakePHP Mortgage Calculator POC demonstrating UI, API, Mocking, and DB validation.

**Architecture:** Node.js + Playwright Test. Uses Page Object Model (POM) and Custom Fixtures to inject page objects and utilities. Tests connect directly to the MySQL container for validation.

**Tech Stack:** TypeScript, Playwright Test, mysql2

## Global Constraints
- Target UI is at http://localhost:8080/
- Target API is POST http://localhost:8080/mortgage-deals/calculate
- Database is MySQL on localhost:3306, user: cmi_user, pass: cmi_password, db: cmi_poc

---

### Task 1: Project Initialization

**Files:**
- Create: `package.json`
- Create: `playwright.config.ts`

**Interfaces:**
- Consumes: N/A
- Produces: Playwright test runner and dependencies

- [ ] **Step 1: Initialize package.json and install dependencies**
```bash
npm init -y
npm install -D @playwright/test @types/node typescript
npm install mysql2
npx playwright install --with-deps chromium firefox webkit
```

- [ ] **Step 2: Create playwright.config.ts**
```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: 0,
  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

- [ ] **Step 3: Commit**
```bash
git add package.json package-lock.json playwright.config.ts
git commit -m "chore: initialize Playwright project and config"
```

### Task 2: Database Helper

**Files:**
- Create: `tests/utils/DbHelper.ts`

**Interfaces:**
- Consumes: `mysql2/promise`
- Produces: `DbHelper` class with `getDealById(id: number)`

- [ ] **Step 1: Write minimal implementation**
```typescript
import mysql from 'mysql2/promise';

export class DbHelper {
    private connectionOptions = {
        host: '127.0.0.1',
        port: 3306,
        user: 'cmi_user',
        password: 'cmi_password',
        database: 'cmi_poc'
    };

    async getDealById(id: number) {
        const connection = await mysql.createConnection(this.connectionOptions);
        const [rows] = await connection.execute('SELECT * FROM mortgage_deals WHERE id = ?', [id]);
        await connection.end();
        return (rows as any[])[0] || null;
    }
}
```

- [ ] **Step 2: Commit**
```bash
git add tests/utils/DbHelper.ts
git commit -m "feat: add DbHelper for MySQL validation"
```

### Task 3: Page Object Model (POM)

**Files:**
- Create: `tests/pages/CalculatorPage.ts`

**Interfaces:**
- Consumes: Playwright `Page`
- Produces: `CalculatorPage` class with `fillForm` and getters.

- [ ] **Step 1: Write implementation**
```typescript
import { Page, Locator } from '@playwright/test';

export class CalculatorPage {
    readonly page: Page;
    readonly propValueInput: Locator;
    readonly downPaymentInput: Locator;
    readonly intRateInput: Locator;
    readonly amortInput: Locator;
    readonly calculateBtn: Locator;
    readonly resultContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        this.propValueInput = page.getByTestId('input-property-value');
        this.downPaymentInput = page.getByTestId('input-down-payment');
        this.intRateInput = page.getByTestId('input-interest-rate');
        this.amortInput = page.getByTestId('input-amortization');
        this.calculateBtn = page.getByTestId('btn-calculate');
        this.resultContainer = page.getByTestId('result-container');
    }

    async goto() {
        await this.page.goto('/');
    }

    async fillForm(propValue: number, downPayment: number, intRate: number, amort: number) {
        await this.propValueInput.fill(propValue.toString());
        await this.downPaymentInput.fill(downPayment.toString());
        await this.intRateInput.fill(intRate.toString());
        await this.amortInput.fill(amort.toString());
        await this.calculateBtn.click();
    }
}
```

- [ ] **Step 2: Commit**
```bash
git add tests/pages/CalculatorPage.ts
git commit -m "feat: add CalculatorPage POM"
```

### Task 4: Custom Fixtures Setup

**Files:**
- Create: `tests/fixtures/base.ts`

**Interfaces:**
- Consumes: `CalculatorPage`, `DbHelper`
- Produces: Extends Playwright `test` object with `calculatorPage` and `dbHelper` fixtures.

- [ ] **Step 1: Write implementation**
```typescript
import { test as base } from '@playwright/test';
import { CalculatorPage } from '../pages/CalculatorPage';
import { DbHelper } from '../utils/DbHelper';

type MyFixtures = {
    calculatorPage: CalculatorPage;
    dbHelper: DbHelper;
};

export const test = base.extend<MyFixtures>({
    calculatorPage: async ({ page }, use) => {
        await use(new CalculatorPage(page));
    },
    dbHelper: async ({}, use) => {
        await use(new DbHelper());
    }
});

export { expect } from '@playwright/test';
```

- [ ] **Step 2: Commit**
```bash
git add tests/fixtures/base.ts
git commit -m "feat: add custom Playwright fixtures"
```

### Task 5: Traditional UI Tests

**Files:**
- Create: `tests/e2e/ui.spec.ts`

**Interfaces:**
- Consumes: `CalculatorPage`, `DbHelper`
- Produces: Playwright Test suite.

- [ ] **Step 1: Write the tests**
```typescript
import { test, expect } from '@playwright/test';
import { CalculatorPage } from '../pages/CalculatorPage';
import { DbHelper } from '../utils/DbHelper';

test.describe('Traditional UI Tests (No Fixtures)', () => {
    test('Successful calculation and DB validation', async ({ page }) => {
        const calcPage = new CalculatorPage(page);
        const db = new DbHelper();

        await calcPage.goto();
        await calcPage.fillForm(500000, 100000, 5, 25);
        
        await expect(calcPage.resultContainer).toContainText('$2,338.36', { timeout: 5000 });
        
        // Wait for deal-id to be set by the frontend logic
        await expect(calcPage.resultContainer).toHaveAttribute('data-deal-id', /.+/);
        const dealIdStr = await calcPage.resultContainer.getAttribute('data-deal-id');
        const dealId = parseInt(dealIdStr as string, 10);
        
        const dbRow = await db.getDealById(dealId);
        expect(dbRow).toBeDefined();
        expect(Number(dbRow.property_value)).toBe(500000);
        expect(Number(dbRow.down_payment)).toBe(100000);
    });

    test('Validation Error UI', async ({ page }) => {
        const calcPage = new CalculatorPage(page);
        await calcPage.goto();
        await calcPage.fillForm(100000, 150000, 5, 25);
        
        await expect(calcPage.resultContainer).toHaveClass(/error/);
        await expect(calcPage.resultContainer).toContainText('Down payment must be less than property value');
    });
});
```

- [ ] **Step 2: Run test to verify it passes**
Run: `npx playwright test tests/e2e/ui.spec.ts --project=chromium`
Expected: 2 passing

- [ ] **Step 3: Commit**
```bash
git add tests/e2e/ui.spec.ts
git commit -m "test: add traditional UI tests with DB validation"
```

### Task 6: Fixtures UI Tests

**Files:**
- Create: `tests/e2e/ui-fixtures.spec.ts`

**Interfaces:**
- Consumes: `tests/fixtures/base.ts`

- [ ] **Step 1: Write the tests**
```typescript
import { test, expect } from '../fixtures/base';

test.describe('Fixtures UI Tests', () => {
    test('Successful calculation using injected POM', async ({ calculatorPage, dbHelper }) => {
        await calculatorPage.goto();
        await calculatorPage.fillForm(500000, 100000, 5, 25);
        
        await expect(calculatorPage.resultContainer).toContainText('$2,338.36', { timeout: 5000 });
        
        await expect(calculatorPage.resultContainer).toHaveAttribute('data-deal-id', /.+/);
        const dealIdStr = await calculatorPage.resultContainer.getAttribute('data-deal-id');
        const dealId = parseInt(dealIdStr as string, 10);
        
        const dbRow = await dbHelper.getDealById(dealId);
        expect(dbRow).toBeDefined();
        expect(Number(dbRow.property_value)).toBe(500000);
    });
});
```

- [ ] **Step 2: Run test to verify it passes**
Run: `npx playwright test tests/e2e/ui-fixtures.spec.ts --project=chromium`
Expected: 1 passing

- [ ] **Step 3: Commit**
```bash
git add tests/e2e/ui-fixtures.spec.ts
git commit -m "test: add custom fixtures UI test"
```

### Task 7: Network Mocking Tests

**Files:**
- Create: `tests/e2e/network.spec.ts`

**Interfaces:**
- Consumes: Playwright `page.route`

- [ ] **Step 1: Write the tests**
```typescript
import { test, expect } from '../fixtures/base';

test.describe('Network Mocking Tests', () => {
    test('Mock 500 Internal Server Error', async ({ page, calculatorPage }) => {
        await page.route('/mortgage-deals/calculate', async route => {
            await route.fulfill({
                status: 500,
                contentType: 'application/json',
                body: JSON.stringify({ message: 'Internal Server Error' })
            });
        });

        await calculatorPage.goto();
        await calculatorPage.fillForm(500000, 100000, 5, 25);
        
        await expect(calculatorPage.resultContainer).toHaveClass(/error/);
        await expect(calculatorPage.resultContainer).toContainText('An error occurred during calculation');
    });

    test('Mock Fake Success Data', async ({ page, calculatorPage }) => {
        await page.route('/mortgage-deals/calculate', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ status: 'success', monthly_payment: 9999999.00, deal_id: 999 })
            });
        });

        await calculatorPage.goto();
        await calculatorPage.fillForm(500000, 100000, 5, 25);
        
        await expect(calculatorPage.resultContainer).toContainText('$9,999,999.00');
    });
});
```

- [ ] **Step 2: Run test to verify it passes**
Run: `npx playwright test tests/e2e/network.spec.ts --project=chromium`
Expected: 2 passing

- [ ] **Step 3: Commit**
```bash
git add tests/e2e/network.spec.ts
git commit -m "test: add network mocking tests"
```

### Task 8: API Tests

**Files:**
- Create: `tests/e2e/api.spec.ts`

**Interfaces:**
- Consumes: Playwright `request`

- [ ] **Step 1: Write the tests**
```typescript
import { test, expect } from '@playwright/test';
import { DbHelper } from '../utils/DbHelper';

test.describe('Direct API Tests', () => {
    test('Successful API calculation', async ({ request }) => {
        const response = await request.post('/mortgage-deals/calculate', {
            data: {
                property_value: 300000,
                down_payment: 50000,
                interest_rate: 4.5,
                amortization_years: 20
            }
        });
        
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.status).toBe('success');
        expect(body.deal_id).toBeGreaterThan(0);
        
        const db = new DbHelper();
        const dbRow = await db.getDealById(body.deal_id);
        expect(Number(dbRow.property_value)).toBe(300000);
    });

    test('API Validation Error', async ({ request }) => {
        const response = await request.post('/mortgage-deals/calculate', {
            data: {
                property_value: 100000,
                down_payment: 150000,
                interest_rate: 5.0,
                amortization_years: 25
            }
        });
        
        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.status).toBe('error');
        expect(body.message).toContain('Down payment must be less than property value');
    });
});
```

- [ ] **Step 2: Run test to verify it passes**
Run: `npx playwright test tests/e2e/api.spec.ts --project=chromium`
Expected: 2 passing

- [ ] **Step 3: Commit**
```bash
git add tests/e2e/api.spec.ts
git commit -m "test: add direct API tests"
```
