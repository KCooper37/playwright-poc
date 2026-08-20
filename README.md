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

- **Run all tests (Headless):** `npx playwright test`
- **Run interactive UI Mode (Recommended):** `npx playwright test --ui`
- **View HTML Reports:** `npx playwright show-report`

## 📖 Test Suite Breakdown & Detailed Scenarios

1. **UI & End-to-End Tests**
   Validates standard user flows (calculating mortgages, adding/dragging Kanban tasks).
2. **Direct API Tests (CakePHP)**
   Bypasses the UI to test the CakePHP REST endpoints directly, verifying backend validation and processing.
3. **Network Interception & Mocking**
   Intercepts browser network traffic to stub server responses, proving UI rendering works independently of backend state.
4. **Accessibility Testing (a11y)**
   Automated accessibility checks (`axe-core`) ensure the UI is usable and compliant (contrast, ARIA labels).
5. **Visual Regression Testing**
   Native snapshot comparisons catch unintended CSS layout changes and dynamic element rendering.
6. **Data Seeding & Database Operations**
   Direct database seeding (`mysql2`) and local storage/state manipulation (React `useKanbanStore`) ensure deterministic test states.
7. **File Downloads (PDF / CSV)**
   Verifies UI features that generate and export data to PDF and CSV formats, including content parsing assertions.
