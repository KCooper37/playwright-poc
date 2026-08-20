# Personal Notes & Interview Talking Points

After my initial interview with CMI Financial for their Lead QA Engineer Automation role, I had the idea to set up a small Playwright proof-of-concept project. Mostly just to play around with it since I don't have much hands-on experience with Playwright specifically (my last job used Cypress).

I leaned heavily on AI tools for this and used Gemini via AntiGravity CLI with Superpower skills. AG is an agentic development platform where you act as "Mission Control" and direct/guide the agents as though they are junior software developers. Let AI build it, and the Engineer (me) designs it, defines the scope, and manages the overall results. Superpowers is a set of skills that force the AI into using specific methodologies when completing tasks.

To start, I had AG create a basic Mortgage Calculator app to test against. I aligned it to CMI's stack (CakePHP, MySQL) and have that running on a Docker container. Once that was up, I started adding and tweaking the Playwright setup.

Ended up with this repo https://github.com/KCooper37/playwright-framework-poc/. 
Tests are in the `tests/e2e` folder and organized into spec files. I created a variety of different test types to explore and showcase the Playwright capabilities and for the most part let AI determine the test coverage (with guidance and review from me).


- **`api-calculator.spec`** => Tests the backend API directly (bypassing the UI) by sending JSON payloads and checking that it calculates correctly and persists the right data to MySQL.
- **`customer-ui-seeding.spec`** => Shows seeding data directly to the DB via raw SQL, bypassing tedious UI setup. That data is then validated in the UI table.
- **`expected-failures.spec`** => A quick demo showing what a failing test looks like, specifically to showcase how Playwright generates HTML reports and traces when assertions fail.
- **`network-mocking.spec`** => Simulates network errors (like forcing a 500 server crash) and intercepts API calls to inject dummy data, proving we can test frontend resilience without backend support.
- **`pdf-export.spec`** => Intercepts a file download in the UI and uses a library to rip the text out of the binary PDF blob to validate its contents.
- **`ui-calculator.spec`** => Traditional E2E testing. Opens the UI and performs various functional math tests.
- **`visual-regression.spec`** => Opens the UI and natively compares the screen to a committed baseline image to catch CSS regressions.

**Fixtures** => These bridge the gap between tests and setup logic. Instead of typing `const calcPage = new CalculatorPage(page)` in every single test, Playwright Fixtures automatically instantiate the Page Objects (and DbHelper) and inject them directly into the test parameters. It keeps the tests super DRY and handles all the setup/teardown in the background.

**Pages** => These are the Page Objects. Playwright prefers using `getByTestId` for locators wherever possible. This file also has helper functions related to that page like `fillForm`, `calculate`, `save`, etc. Some of these (like `fillForm`) could be abstracted out further when more pages with forms exist.

**Utils** => Other helper files the tests can use:
- **`ApiClient`** => Helper functions for interacting with the application API endpoints.
- **`CalculatorUtils`** => Helper functions for math calculations.
- **`DbHelper`** => Helpers for interacting with the MySQL database directly.

**dotenv** => Manages environment variables like URL, HOST, DB credentials, etc.


**CI/CD** => setup a GitHub Actions CI/CD pipeline to run the Playwright tests on any PR to round out the POC and show how the tests can integrate into the workflow => https://github.com/KCooper37/playwright-framework-poc/actions 




**Phase 2** => Review framework and fill gaps

Used AI to review the framework as an "Expert" and provide feedback. Then had Antigravity implement these.

- Accessibility testing > run automated accessibility scan and report results
- Mobile Viewport Testing > 
- Boundary & Edge Cases > 
- API Contract & Security Testing > 
- Visucal Regression Expansion > 

**PHPUnit** => Added some basic PHPUnit tests to run in the Docker container during the CI run to better simulate a real pipeline setup.