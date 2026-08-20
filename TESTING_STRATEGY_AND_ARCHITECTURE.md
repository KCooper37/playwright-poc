# Automated Test Framework Architecture & Strategy

This document outlines the architecture, design choices, and test strategies employed in the CMI Playwright Framework Proof-of-Concept. It maps directly to the required responsibilities for the Software Test Engineer in Automation role.

## 1. End-to-End Automated Test Suites & Framework
**Requirement:** *Design, build, and own end-to-end automated test suites and the framework behind them (page objects, fixtures, deterministic seed/cleanup, reusable helpers).*

- **Page Object Model (POM):** The framework uses the POM design pattern (`tests/pages/CalculatorPage.ts`) to encapsulate UI locators and actions. This decouples the test logic from the DOM structure, meaning if the UI changes, only the Page Object needs to be updated.
- **Custom Fixtures:** Tests leverage Playwright fixtures (`tests/fixtures/base.ts`) to automatically initialize Page Objects, API clients, and Database helpers before each test. This ensures a clean, DRY (Don't Repeat Yourself) test structure.
- **Deterministic Cleanup:** The `dbHelper` fixture exposes methods like `truncateDealsTable()`. We use this in `test.beforeEach` hooks to completely wipe the database state before every test. This guarantees deterministic behavior and eliminates test cross-contamination (flakiness).
- **Reusable Helpers:** Complex business logic (like mortgage amortization math) is abstracted into `tests/utils/CalculatorUtils.ts`. Instead of hardcoding expected strings (which become brittle), tests dynamically calculate expected outcomes, leading to highly robust data-driven testing.

## 2. API-Level and Integration Tests
**Requirement:** *Develop API-level and integration tests that validate business rules, the deal lifecycle, document workflows, and reporting outputs.*

- **API Deal Validation:** `tests/e2e/api-calculator.spec.ts` sends direct JSON payloads to the REST API (`/mortgage-deals/calculate`). It asserts on the JSON responses, status codes, and ensures that the backend correctly computes the deal parameters.
- **Document Workflows:** `tests/e2e/pdf-export.spec.ts` tests the end-to-end reporting workflow. It creates a deal in the UI, grabs the dynamic Deal ID, downloads the generated PDF blob via API, uses `pdf-parse` to extract the raw text, and verifies the generated document perfectly matches the input data.
- **Deal Lifecycle:** The framework validates the creation of deals via API, the retrieval and persistence of those deals in MySQL (via `DbHelper`), and the export of those deals to PDF.

## 3. CI/CD Integration
**Requirement:** *Integrate automated suites into our CI/CD pipelines (Bitbucket Pipelines) so tests run reliably on every pull request and deployment.*

- **Containerized Testing:** The entire CakePHP application and MySQL database are spun up dynamically inside a GitHub Actions runner (easily portable to Bitbucket Pipelines) using `docker compose up --wait`.
- **Race Condition Handling:** The framework explicitly forces TCP health checks on the MySQL database (`127.0.0.1` vs `localhost`) to prevent premature test execution before the TCP sockets are fully initialized, eliminating environment flakiness.
- **Cross-Browser Support:** The `playwright.config.ts` is configured to run tests completely in parallel (`fullyParallel: true`) across Chromium, Firefox, and WebKit (Safari) engines, ensuring broad compatibility.

## 4. Test Strategy Across the Pyramid
**Requirement:** *Define the test strategy across the pyramid and partner with engineers on PHPUnit coverage so unit, integration, and E2E layers complement each other.*

- **E2E Layer:** Playwright handles the top of the pyramid. It tests the system exactly as a user (or API client) would.
- **Integration Layer:** By hitting the REST API directly without relying on the UI, we validate the controller, ORM, and database integration rapidly.
- **Unit Layer Partnership:** The complex mathematical formulas in `CalculatorUtils.ts` mirror the logic in `MortgageDealsController.php`. By establishing ground truth expected values, this framework provides the exact boundary conditions and assertions that engineers should replicate in their PHPUnit unit tests.

## 5. AI-Assisted Tooling
**Requirement:** *Use AI-assisted tools to accelerate test authoring, data generation, and failure triage, while critically reviewing everything they produce.*

- **Failure Triage:** The `api-calculator.spec.ts` test was intentionally augmented to catch non-JSON errors, extract the raw CakePHP HTML stack trace, and dump it to `console.error`. This enables AI agents (and human engineers) to instantly read the underlying `PDOException` in the CI logs without having to SSH into the runner.
- **Data Generation:** Presets and dynamic math utilities allow for rapidly generating infinite test scenarios without manual calculation.

## Next Steps for Production Implementation
1. **Faker Integration:** Introduce `@faker-js/faker` to generate completely randomized names, addresses, and deal scenarios.
2. **Visual Regression:** Add `expect(page).toHaveScreenshot()` assertions for critical UI components to catch CSS regressions.
3. **Authentication:** Implement `auth` fixtures to handle JWT tokens or session cookies if the Mortgage app implements user accounts, allowing tests to bypass login screens.
