# Playwright Framework POC Design

## Overview
A Playwright-based end-to-end testing framework targeting the CakePHP Mortgage Calculator POC. The framework will demonstrate modern automation practices, including the Page Object Model (POM), custom Playwright Fixtures, direct API testing, network mocking, and cross-browser testing.

## Directory Structure
```text
cmi-playwright-framework-poc/
├── package.json               
├── playwright.config.ts       
└── tests/
    ├── e2e/
    │   ├── ui.spec.ts         # Traditional POM instantiation
    │   ├── ui-fixtures.spec.ts# Modern Fixture injection
    │   ├── api.spec.ts        # Direct API calls
    │   └── network.spec.ts    # Network mocking
    ├── pages/
    │   └── CalculatorPage.ts  # POM for the calculator UI
    ├── fixtures/
    │   └── base.ts            # Custom fixtures setup
    └── utils/
        └── DbHelper.ts        # Database connection and queries
```

## Testing Strategy & Scenarios

### 1. UI & Visual Testing (`ui.spec.ts` & `ui-fixtures.spec.ts`)
- **Valid Calculation:** Fill form with valid data (e.g. 500k value, 100k down, 5%, 25 yrs), assert result is `$2,338.36`.
- **Validation Error:** Fill form where down payment > property value, assert UI displays the validation error.
- **Visual Regression:** Take a screenshot of the filled-out form and assert against a baseline image.

### 2. API Testing (`api.spec.ts`)
- **Valid Request:** Send JSON payload directly to `/mortgage-deals/calculate`, assert 200 OK and `status: success`.
- **Validation Error:** Send payload with down payment > property value, assert 400 Bad Request and expected error message.

### 3. Network Interception / Mocking (`network.spec.ts`)
- **Mocked Server Error (500):** Intercept the `/mortgage-deals/calculate` request and force a 500 error response to test UI error handling without hitting the backend.
- **Mocked Success (Fake Data):** Intercept the request and return a mocked successful payload with a fake, extreme monthly payment (e.g., `$9,999,999.00`). Assert that the UI renders this mocked value, proving it can be tested independently of the database.

### 4. Database Validation (Integrated)
- After a successful UI or API calculation test, extract the `deal_id` returned by the server.
- Use `DbHelper.ts` (wrapping `mysql2`) to query the `mortgage_deals` table on `localhost:3306`.
- Assert the database row exactly matches the inputs used in the test.

## Configuration
- Framework will use Playwright's native cross-browser testing capabilities (Chromium, Firefox, WebKit).
- Tests will be configured for parallel execution.
