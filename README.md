# Multi-App E2E Testing Framework POC (Playwright)

A comprehensive end-to-end (E2E) and API testing framework built to evaluate **Playwright**. This repository tests a dual-application architecture: a **CakePHP 5 + MySQL Mortgage Calculator** and a **React-based Kanban Board**, all containerized via Docker.

## 🏗️ Architecture & Stack Overview

```text
playwright-poc/
├── .github/workflows/          # CI/CD pipelines (GitHub Actions)
├── docker-compose.yml          # Multi-container orchestration (CakePHP, React, MySQL)
├── apps/                       # Target Applications
│   ├── php-mortgage-app/       # CakePHP 5 Mortgage Calculator app
│   └── react-kanban-app/       # React Kanban Board app
├── package.json
├── playwright.config.ts
└── tests/
    ├── php-mortgage-app/       # Playwright CakePHP tests (UI, API, Mocking, PDF, etc.)
    └── react-kanban-app/       # Playwright React tests (UI, Drag-Drop, Visual)
```

## 🚀 Getting Started

### 1. Install Test Dependencies

```bash
npm install
npx playwright install --with-deps
```

*Note: Playwright will automatically start the Docker target applications (`docker compose up -d`) when running tests, as configured in `playwright.config.ts`.*

## 🧪 Running Tests

### Standard Test Commands
- **Run all containerized app tests (Headless):** 
  ```bash
  npx playwright test
  ```
- **Run ONLY the Perch Mortgage Calculator tests (Fast, bypasses local Docker apps):**
  ```bash
  npx playwright test tests/perch-mortgage-calculator --no-deps
  ```
- **Run Perch tests across multi-browsers simultaneously (Chromium, Firefox, WebKit):**
  ```bash
  npx playwright test tests/perch-mortgage-calculator --no-deps --project=perch-calculator-chromium --project=perch-calculator-firefox --project=perch-calculator-webkit
  ```
- **Run ONLY fast local unit math tests (No browser, < 1 sec execution):**
  ```bash
  npx playwright test tests/perch-mortgage-calculator --no-deps --grep "Unit-Level"
  ```

---

### 🖥️ Watching Tests, UI Mode & Reporting Options

> **Is there a live "watch mode" like Cypress?**
> Unlike Cypress (which runs inside the browser and continuously re-runs tests on save), Playwright separates **execution** from **inspection**:
> 1. **Interactive UI Mode (`npx playwright test --ui`):** Provides a full-screen application with a time-travel timeline, DOM snapshots, network inspector, locator picker, and watch toggles per test file.
> 2. **Headed Mode (`--headed`):** Opens actual browser windows (Chrome, Firefox, Safari) live on your screen so you can physically watch Playwright interact with elements.
> 3. **HTML Report (`npx playwright show-report`):** Generates an interactive web report after a run with embedded step-by-step video recordings, screenshots, and Playwright Trace Viewer files (`trace.zip`).

#### Commands for Live Visuals & Debugging:

```bash
# 1. Launch Interactive UI Mode (Targeting Perch tests directly):
npx playwright test tests/perch-mortgage-calculator --ui

# 2. Watch browsers visually execute in real-time (Headed mode):
npx playwright test tests/perch-mortgage-calculator --headed --no-deps

# 3. Generate and open interactive HTML report with step video recordings:
npx playwright show-report
```

---

## 📖 Test Suite Breakdown & Detailed Scenarios

1. **Worked Example: Perch Mortgage Calculator (`tests/perch-mortgage-calculator/`)**
   - **Business Rules:** Validates Canadian mortgage calculations (CMHC Default Insurance tiers, minimum down payment limits, and Canadian semi-annual interest compounding math).
   - **Multi-Layered Coverage:** Includes sub-second local unit tests for mortgage math formulas + Playwright UI E2E tests for widget reactivity.
   - **Test Suite Status:** ✅ **24/24 tests passing** across Chromium & Firefox
   - **Test Layers:**
     - **Page Load & Widget Rendering** (2 tests): Verify calculator widget loads and core input fields render inside iframe
     - **Core Payment Calculation (UI)** (9 tests): Calculate payments for various scenarios (10% down, 20% down, 15-year amortization, dynamic updates, property value changes, down payment changes, scenario comparisons)
     - **Business Rules & Mortgage Math (Unit-Level)** (3 tests): Fast local validation of CMHC premiums, minimum down payment tiers, and Canadian compounding formulas (no browser required)
   - **Key Design Decisions:**
     - Uses **realistic payment ranges** (not exact brittle values) to catch calculation errors while avoiding false positives
     - **Page Object Model** for reliable element interaction and assertion methods
     - **Fixture-based test data** with preset scenarios (STANDARD_INSURED, CONVENTIONAL_NO_INSURANCE, etc.)
     - Tests validated against actual calculator output (10% down → ~$2,762/month, 20% down → ~$2,381/month)
2. **UI & End-to-End Tests (`tests/php-mortgage-app/`, `tests/react-kanban-app/`)**
   Validates standard user flows (calculating mortgages, adding/dragging Kanban tasks).
3. **Direct API Tests (CakePHP)**
   Bypasses the UI to test the CakePHP REST endpoints directly, verifying backend validation and processing.
4. **Network Interception & Mocking**
   Intercepts browser network traffic to stub server responses, proving UI rendering works independently of backend state.
5. **Accessibility Testing (a11y)**
   Automated accessibility checks (`axe-core`) ensure the UI is usable and compliant (contrast, ARIA labels).
6. **Visual Regression Testing**
   Native snapshot comparisons catch unintended CSS layout changes and dynamic element rendering.
7. **Data Seeding & Database Operations**
   Direct database seeding (`mysql2`) and local storage/state manipulation (React `useKanbanStore`) ensure deterministic test states.
8. **File Downloads (PDF / CSV)**
   Verifies UI features that generate and export data to PDF and CSV formats, including content parsing assertions.

---

## 🎓 Perch Mortgage Calculator — Project Structure & Architecture

### Directory Layout

```
tests/perch-mortgage-calculator/
├── fixtures/
│   └── test-data.ts                    # Test fixtures: scenarios (STANDARD_INSURED, etc.)
├── pages/
│   └── PerchCalculatorPage.ts          # Page Object Model: element locators & methods
├── perch-calculator.spec.ts            # 24 E2E + unit tests (all passing)
└── README.md                           # Detailed test documentation
```

### Test Fixtures & Business Logic Organization

**Current Structure:**
- `test-data.ts` contains both **test fixtures** (input data) and **utility functions** (mortgage calculations)

**Best Practice Note:**
The utility functions (`calculateCMHCPremium()`, `calculateCanadianMonthlyPayment()`, `calculateMinimumDownPayment()`) are currently co-located with test fixtures in `test-data.ts`. For larger projects, these formulas should live in a dedicated utilities folder:

```
tests/perch-mortgage-calculator/
├── fixtures/test-data.ts               # ONLY test input scenarios
├── utils/mortgage-calculations.ts      # Business logic: formulas & calculations
└── pages/PerchCalculatorPage.ts        # UI interaction & assertion methods
```

**Why this matters:** Separates concerns (fixtures ≠ business logic) and makes utilities reusable by production code if needed.

### Test Coverage Approach

| Layer | Tests | Runtime | Purpose |
|-------|-------|---------|---------|
| **Unit** | 3 | < 1 sec | Pure math validation (CMHC, compounding, minimums) — no browser |
| **UI E2E** | 21 | ~2 min | Form → Payment validation (page load, calculations, dynamics) |
| **Total** | 24 | ~2 min | Full pyramid: unit confidence + end-to-end verification |

### Expected Calculator Outputs (Validated Against Real App)

- **$500K property, 10% down, 5.24% rate, 25 years:** ~$2,762/month
- **$500K property, 20% down, 5.24% rate, 25 years:** ~$2,381/month  
- **$500K property, 20% down, 5.24% rate, 15 years:** ~$3,287/month (higher = shorter amortization)

Tests use **realistic ranges** around these values (±5-10%) to catch calculation errors while avoiding brittle exact-match assertions.

### Running Perch Tests

```bash
# All 24 tests (Chromium + Firefox)
npm test -- tests/perch-mortgage-calculator

# Only E2E UI tests (skip unit tests)
npm test -- tests/perch-mortgage-calculator --grep "Page Load|Core Payment"

# Only fast unit math tests (< 1 sec)
npm test -- tests/perch-mortgage-calculator --grep "Unit-Level"

# Interactive debugging
npm test -- tests/perch-mortgage-calculator --ui
```
