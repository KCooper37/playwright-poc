# Design Spec: Robot Framework Proof of Concept (POC) - Integrated

## 1. Overview
This POC evaluates Robot Framework by integrating it into the existing `AutomationFrameworks` repository. It will be compared apples-to-apples with Playwright, Cypress, and others by testing the local `php-mortgage-app` and `react-kanban-app`. 

This POC spans core capabilities and advanced automation techniques:
1. **Web UI testing** using the Playwright-powered `Browser` library.
2. **API testing** using the `RequestsLibrary`.
3. **Data Seeding & Cleanup** using custom Python keywords (`pymysql`).
4. **Accessibility (A11y)** using the Axe-Core extension.
5. **Visual Regression** using a custom Python image comparison keyword.
6. **PDF Validation** using a custom Python keyword (`pdfplumber`).

---

## 2. Directory Structure
All POC files will be stored in the `/home/cooper/AppDev/AutomationFrameworks/frameworks/robotframework` folder under this layout:

```text
frameworks/robotframework/
├── .venv/                      # Python virtual environment
├── requirements.txt            # Declared python dependencies
├── resources/
│   ├── pages/
│   │   ├── mortgage_page.resource  # Page object for Mortgage App UI
│   │   └── kanban_page.resource    # Page object for Kanban App UI
│   ├── api/
│   │   └── mortgage_api.resource   # API keywords for Mortgage App
│   ├── helpers/
│   │   ├── DbHelper.py             # Python keywords for DB Seeding/Cleanup
│   │   ├── PdfHelper.py            # Python keywords for PDF parsing
│   │   └── VisualHelper.py         # Python keywords for image comparison
│   └── common.resource             # Setup/teardown (Browser management)
└── tests/
    ├── ui_mortgage.robot       # Mortgage App UI tests + Visual/PDF
    ├── api_mortgage.robot      # Mortgage App API tests
    └── ui_kanban.robot         # Kanban App UI tests + Accessibility
```

---

## 3. Component Details & Test Scenarios

### A. Core Configuration & Libraries
* **`requirements.txt`**:
  - `robotframework` & `robotframework-browser`
  - `robotframework-requests`
  - `pymysql` (Database interactions)
  - `pdfplumber` (PDF text extraction)
  - `scikit-image` & `numpy` (Visual regression math)
  - `robotframework-browser-extensions-axe` (A11y)

### B. UI Tests (Playwright Engine)

#### Scenario 1: Mortgage App (`tests/ui_mortgage.robot`)
* **Data Seeding Hook**: Uses `DbHelper.py` in the `Test Setup` to truncate the DB and insert a baseline test deal.
* **Core UI Flow**: Fill out a mortgage calculation, submit, and verify the resulting schedule.
* **Visual Regression**: Captures a screenshot of the results table and uses `VisualHelper.py` to compare it against a known baseline image.
* **PDF Validation**: Clicks "Export to PDF", downloads the blob, passes the file path to `PdfHelper.py`, and asserts that the parsed text contains the expected amortization data.

#### Scenario 2: Kanban App (`tests/ui_kanban.robot`)
* **Core UI Flow**: Add a task to a column and drag-and-drop it to a different status.
* **Accessibility**: Executes `Check Axe Accessibility` keyword on the Kanban board to assert 0 critical WCAG violations.

### C. API Tests (Requests Engine)

#### Scenario 3: Mortgage API Integration (`tests/api_mortgage.robot`)
* **Test Case**:
  * Sends a `POST` request to the backend calculator endpoint.
  * Verifies the status code is `200` or `201`.
  * Validates the JSON payload math (monthly payment, total interest) matches expected ground-truth values.

---

## 4. Custom Python Libraries (The "Helpers")
To match the Playwright implementation, we extend Robot Framework using native Python:

1. **`DbHelper.py`**:
   Exposes keywords like `Truncate Deals Table` and `Seed Default Deal`. Connects to MySQL using credentials from the environment.
2. **`PdfHelper.py`**:
   Exposes `Get Text From PDF`. Uses `pdfplumber` to open the downloaded file and returns the raw string for the `.robot` test to run assertions against.
3. **`VisualHelper.py`**:
   Exposes `Compare Screenshots`. Takes a baseline image path and an actual image path, runs a structural similarity index (SSIM) via `scikit-image`, and fails the test if the similarity drops below 99%.
