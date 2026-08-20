# Design Specification: React Kanban Board

## 1. Overview
This specification details the architecture and testing strategy for a new React-based Kanban Board application. As part of a larger Test Automation Portfolio, this application is specifically designed to provide a modern Single Page Application (SPA) testing target, focusing on complex UI interactions and matching the comprehensive testing coverage established in the CakePHP mortgage app.

## 2. Architecture & Tech Stack
- **Framework:** React 18, Vite, TypeScript
- **State Management:** Zustand (for lightweight global state across columns)
- **API Simulation:** MSW (Mock Service Worker) or built-in Vite API routes to simulate backend interactions.
- **Styling:** Vanilla CSS with a dark "glassmorphism" theme
- **Deployment:** Dockerized within the existing multi-app monorepo (Port 3000)

## 3. UI Components & Layout
The application will consist of a single main view:
- **Board Container:** A horizontal flex layout holding three fixed columns: `To Do`, `In Progress`, and `Done`.
- **Task Cards:** Draggable components displaying Task Title, Priority Badge, and Assignee.
- **"Add Task" Modal:** A dialog overlay for creating new tasks with form validation.
- **"Export Board" Feature:** A button that generates and downloads a summary report (PDF or CSV) of the current board state.

## 4. Comprehensive Testing Strategy (Playwright)
To maintain consistency with the existing automation portfolio, the Playwright suite for the React app will cover the following dimensions:

1. **Complex UI Interactions (E2E)**
   - *Drag-and-Drop:* Using `page.dragAndDrop()` to move cards and verify DOM re-ordering.
   - *Inline Editing & Overlays:* Asserting focus/blur states, keyboard events, and modal focus trapping.

2. **API & Data Seeding**
   - Direct API calls to the mocked backend to seed the Kanban board state before UI tests run, bypassing manual setup.

3. **Network Mocking & Resilience**
   - Intercepting network requests to inject deliberate 500 errors or latency, verifying that the optimistic UI gracefully handles rollbacks and displays error toasts.

4. **Visual Regression**
   - Natively capturing and comparing screenshots of the board layout, individual cards, and the dark theme to catch CSS regressions.

5. **Accessibility (a11y)**
   - Integrating `axe-core` to scan the board and modals for WCAG compliance (color contrast, ARIA labels for drag-and-drop elements).

6. **File Downloads (PDF/CSV Export)**
   - Simulating a user clicking the "Export Board" button, intercepting the download, and validating the contents of the generated file.

## 5. Automation Integration
All interactive elements will be instrumented with unique `data-testid` attributes. The existing `playwright.config.ts` will route the `react-app` project directly to this application for seamless execution of the comprehensive test suite outlined above.
