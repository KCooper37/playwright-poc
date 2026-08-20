# Test Framework Expansion & PHPUnit Integration Design

## 1. Playwright Test Gaps

### Accessibility (a11y)
- **Tooling:** Install `@axe-core/playwright`.
- **Implementation:** Create a new test file `tests/e2e/a11y.spec.ts` that runs accessibility scans on the main calculator UI.

### Mobile Viewport Testing
- **Tooling:** Native Playwright projects.
- **Implementation:** Update `playwright.config.ts` to include a mobile project (e.g., `Mobile Chrome` or `Mobile Safari`). This will automatically run all existing and new tests against a simulated mobile viewport to ensure responsiveness and functionality.

### Boundary & Edge Cases
- **Implementation:** Add negative test cases to `tests/e2e/ui-calculator.spec.ts` (or equivalent file) to test scenarios like:
  - Property Value = $0
  - Interest Rate = 0%
  - Negative values (if permitted/expected to throw a specific error)
  - Unreasonably large numbers.

### Visual Regression Testing (Expanding Existing)
- **Implementation:** I see you already have `tests/e2e/visual-regression.spec.ts` which checks the baseline calculator form! We can expand this existing file to capture screenshots of different states (e.g., the form with a validation error displayed, or the form with a successful calculation result shown).

### API Contract & Security Testing
- **Implementation:** Add tests to `tests/e2e/api-calculator.spec.ts` covering:
  - Missing required fields in the payload.
  - Incorrect data types (e.g., strings instead of numbers).
  - Malformed JSON.

## 2. PHPUnit Integration (Option A: Docker-Native)

### Setup
- Ensure `phpunit/phpunit` is installed in the CakePHP application (`cakeapp/composer.json`).
- Verify `phpunit.xml.dist` is correctly configured to find tests in `cakeapp/tests/TestCase/`.

### Test Implementation
- Create a basic unit test in `cakeapp/tests/TestCase/Controller/MortgageDealsControllerTest.php` (or similar logical place, perhaps a Form/Calculation service if it existed, but since calculation is in the controller, we'll test the controller or extract logic).
- *Self-correction:* To test the pure calculation logic efficiently in PHPUnit, it's best to extract it or at least test the endpoint's raw PHP handling. If we just want basic PHPUnit tests in the pipeline, we can write a simple test for the Controller's calculation method.

### Pipeline Simulation
- Since we aren't editing a full CI/CD yaml right now, we will add an npm script in the root `package.json` to simulate the pipeline step:
  - `"test:phpunit": "docker compose exec -T web vendor/bin/phpunit"`
- This allows developers to run PHPUnit exactly as the pipeline would (via Docker).
