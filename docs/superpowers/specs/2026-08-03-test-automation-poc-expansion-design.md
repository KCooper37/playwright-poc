# Design Specification: Test Automation POC Portfolio Expansion

## 1. Project Overview
This project transforms an existing CakePHP/Playwright repository into a comprehensive, multi-stack Test Automation Portfolio. The goal is to demonstrate advanced Software Development Engineer in Test (SDET) capabilities across different frontend frameworks (React, Vue, CakePHP) and automation tools (Playwright, Cypress, WebdriverIO/Appium) within a unified monorepo structure.

## 2. Monorepo Architecture & Orchestration
The repository will be restructured into a Multi-App Monorepo.

### Directory Layout
```text
.
├── apps/
│   ├── cakeapp/                   # CakePHP 5 + MySQL Mortgage Calculator (Existing)
│   ├── react-app/                 # React 18 + Vite + TS (Loan & Payment Dashboard)
│   └── vue-app/                   # Vue 3 + Vite + TS (Financial Planner & Budget Tracker)
├── frameworks/
│   ├── playwright/                # Unified Playwright Automation Suite (Phase 1)
│   ├── cypress/                   # Unified Cypress Framework (Phase 2)
│   └── mobile/                    # WebdriverIO + Appium Mobile Framework (Phase 3)
├── docker-compose.yml             # Orchestrates CakePHP, React, Vue & MySQL services
├── package.json                   # Root workspace scripts (Lerna/npm workspaces or similar)
└── README.md                      # Comprehensive Portfolio Overview
```

### Orchestration
- **CakePHP App**: Port 8080 (Apache/PHP 8.2), Port 3306 (MySQL)
- **React App**: Port 3000 (Vite Dev Server)
- **Vue App**: Port 3001 (Vite Dev Server)
- A unified `docker-compose.yml` will launch all services concurrently for seamless local testing.

## 3. Application Specifications

### 3.1 PHP App (`apps/cakeapp`)
- **Stack**: CakePHP 5, MySQL.
- **Features**: Mortgage calculator, DB logging, PDF export, REST API.
- **Testing Focus**: Traditional server-rendered forms, API testing, Direct MySQL assertions.

### 3.2 React App (`apps/react-app`)
- **Stack**: React 18, Vite, TypeScript.
- **Features**: Loan Portfolio Dashboard, Payment Amortization Calculator.
- **Testing Focus**: Complex UI states (React Hooks, TanStack Table), LocalStorage state injection, frontend API mocking/intercepting.

### 3.3 Vue App (`apps/vue-app`)
- **Stack**: Vue 3 (Composition API), Vite, TypeScript, Pinia.
- **Features**: Financial Budget Planner, Dynamic Goal Tracker.
- **Testing Focus**: Reactive form controls, Pinia store state verification, real-time dynamic total calculations.

## 4. Automation Frameworks Roadmap

### 4.1 Phase 1: Playwright Framework
A single, unified Playwright suite located at `frameworks/playwright/`.
- **Multi-Project Config**: `playwright.config.ts` will define projects for `cakeapp`, `react-app`, and `vue-app`, enabling targeted or comprehensive execution.
- **Architecture**: 
  - `page-objects/`: Grouped by application.
  - `fixtures/`: Shared utilities (logging, reports) and app-specific setups (DB seeding, state mocking).
- **Test Types**: E2E UI, API, Visual Regression, Accessibility (axe-core).

### 4.2 Phase 2: Cypress Framework
A unified Cypress suite located at `frameworks/cypress/`.
- **Goal**: Replicate key Playwright scenarios to showcase cross-tool proficiency.
- **Architecture**: Multi-app configuration utilizing environment variables for base URLs, custom commands, and Cypress-native intercept patterns.

### 4.3 Phase 3: Mobile Automation
Mobile app and automation suite.
- **App**: `apps/mobile-app/` (React Native or Flutter simple calculator/dashboard).
- **Automation**: `frameworks/mobile/` utilizing WebdriverIO and Appium.
- **Testing Focus**: Mobile-specific locators, cross-platform (iOS/Android) execution, touch interactions.

## 5. Next Steps (Implementation Plan)
1. Initialize the monorepo structure and move the existing CakePHP app and Playwright tests into their new `apps/` and `frameworks/` directories.
2. Scaffold the React and Vue applications.
3. Update Docker orchestration to support all three web applications.
4. Refactor the Playwright configuration for multi-project execution across the three apps.
