# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/perch-mortgage-calculator/perch-calculator.spec.ts >> Perch Mortgage Calculator — Core Payment Calculation (UI) >> should update payment reactively when property value changes
- Location: tests/perch-mortgage-calculator/perch-calculator.spec.ts:97:9

# Error details

```
Error: expect(locator).not.toHaveText(expected) failed

Locator:  locator('.perch-widget iframe').contentFrame().locator('div').filter({ hasText: /^\$[0-9,]+$/ }).first()
Expected: not "$2,082"
Received: "$2,082"
Timeout:  5000ms

Call log:
  - Expect "not toHaveText" with timeout 5000ms
  - waiting for locator('.perch-widget iframe').contentFrame().locator('div').filter({ hasText: /^\$[0-9,]+$/ }).first()
    14 × locator resolved to <div class="fw-bold text-uppercase fs-1 text-primary">$2,082</div>
       - unexpected value "$2,082"

```

```yaml
- text: $2,082
```

# Test source

```ts
  4   |     CONVENTIONAL_NO_INSURANCE,
  5   |     MINIMUM_DOWN_PAYMENT,
  6   |     HIGH_VALUE_BLENDED,
  7   |     MILLION_DOLLAR,
  8   |     VARIABLE_RATE,
  9   |     BIWEEKLY_ACCELERATED,
  10  |     buildCalculatorInputs,
  11  |     calculateCanadianMonthlyPayment,
  12  |     calculateCMHCPremium,
  13  |     calculateMinimumDownPayment,
  14  | } from './fixtures/test-data';
  15  | 
  16  | /**
  17  |  * ============================================================================
  18  |  *  WORKED EXAMPLE — Business Rule: Canadian Mortgage Payment Calculation
  19  |  * ============================================================================
  20  |  *
  21  |  *  Business Rule:
  22  |  *    "Given a property value, down payment, interest rate, amortization period,
  23  |  *     rate type, and payment frequency, the calculator SHALL display the correct
  24  |  *     periodic payment amount. If the down payment is < 20%, CMHC mortgage
  25  |  *     default insurance SHALL be factored into the mortgage balance."
  26  |  *
  27  |  *  Test Coverage Map:
  28  |  *  ┌─────────────────────┬──────────────────────────────────────────────────────┐
  29  |  *  │ Layer               │ What is tested                                      │
  30  |  *  ├─────────────────────┼──────────────────────────────────────────────────────┤
  31  |  *  │ Unit (TS utils)     │ Math formulas: Canadian semi-annual compounding,    │
  32  |  *  │                     │ CMHC premium tiers, min down payment rules          │
  33  |  *  │                     │ → These run locally, no browser needed              │
  34  |  *  ├─────────────────────┼──────────────────────────────────────────────────────┤
  35  |  *  │ UI E2E (this file)  │ Form input → reactive output verification on the   │
  36  |  *  │                     │ public Perch calculator. Validates that the widget  │
  37  |  *  │                     │ renders, accepts inputs, and produces visible       │
  38  |  *  │                     │ payment results. Covers happy-path, edge cases,     │
  39  |  *  │                     │ and cross-input interaction.                        │
  40  |  *  ├─────────────────────┼──────────────────────────────────────────────────────┤
  41  |  *  │ API / Integration   │ NOT COVERED HERE — would hit backend endpoints      │
  42  |  *  │ (hypothetical)      │ like POST /api/v1/calculate to verify server-side   │
  43  |  *  │                     │ computation matches the UI. See the php-mortgage-   │
  44  |  *  │                     │ app project for an example of this pattern.         │
  45  |  *  ├─────────────────────┼──────────────────────────────────────────────────────┤
  46  |  *  │ Not automated       │ Visual design review, accessibility audit (manual   │
  47  |  *  │                     │ screen reader walkthrough), cross-browser rendering │
  48  |  *  │                     │ nuances on Safari iOS.                              │
  49  |  *  └─────────────────────┴──────────────────────────────────────────────────────┘
  50  |  *
  51  |  *  Test Data Source: Static fixtures in test-data.ts. No external DB needed —
  52  |  *  expected values are computed dynamically using the Canadian mortgage formula.
  53  |  *
  54  |  * ============================================================================
  55  |  */
  56  | 
  57  | test.describe('Perch Mortgage Calculator — Page Load & Widget Rendering', () => {
  58  |     test.beforeEach(async ({ perchCalculator }) => {
  59  |         await perchCalculator.goto();
  60  |     });
  61  | 
  62  |     test('should load page heading and display embedded calculator widget', async ({ perchCalculator }) => {
  63  |         await perchCalculator.verifyPageLoaded();
  64  |         await expect(perchCalculator.widgetContainer).toBeVisible();
  65  |     });
  66  | 
  67  |     test('should render core input fields inside the iframe', async ({ perchCalculator }) => {
  68  |         await expect(perchCalculator.propertyValueInput).toBeVisible();
  69  |         await expect(perchCalculator.downPaymentInput).toBeVisible();
  70  |         await expect(perchCalculator.mortgageRateInput).toBeVisible();
  71  |         await expect(perchCalculator.amortizationDropdown).toBeVisible();
  72  |     });
  73  | });
  74  | 
  75  | test.describe('Perch Mortgage Calculator — Core Payment Calculation (UI)', () => {
  76  |     test.beforeEach(async ({ perchCalculator }) => {
  77  |         await perchCalculator.goto();
  78  |     });
  79  | 
  80  |     test('should calculate monthly payment for a standard insured mortgage (10% down)', async ({ perchCalculator }) => {
  81  |         // Arrange: 10% down on $500K = $450K mortgage + CMHC insurance
  82  |         await perchCalculator.fillCalculator(STANDARD_INSURED);
  83  | 
  84  |         // Assert: widget shows a formatted payment result inside iframe
  85  |         const payment = await perchCalculator.getPaymentAmount();
  86  |         expect(payment).toContain('$');
  87  |         expect(payment.length).toBeGreaterThan(1);
  88  |     });
  89  | 
  90  |     test('should calculate monthly payment for a conventional mortgage (20% down, no insurance)', async ({ perchCalculator }) => {
  91  |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  92  | 
  93  |         const payment = await perchCalculator.getPaymentAmount();
  94  |         expect(payment).toContain('$');
  95  |     });
  96  | 
  97  |     test('should update payment reactively when property value changes', async ({ perchCalculator }) => {
  98  |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  99  |         const initialPayment = await perchCalculator.getPaymentAmount();
  100 | 
  101 |         await perchCalculator.setPropertyValue('750000');
  102 | 
  103 |         // Wait for the payment display text to reactively change from the initial value
> 104 |         await expect(perchCalculator.paymentAmountDisplay).not.toHaveText(initialPayment, { timeout: 5000 });
      |                                                                ^ Error: expect(locator).not.toHaveText(expected) failed
  105 |     });
  106 | });
  107 | 
  108 | test.describe('Perch Mortgage Calculator — Business Rules & Mortgage Math (Unit-Level)', () => {
  109 |     /**
  110 |      * These fast unit tests validate the underlying business rules (CMHC tiers & Canadian compounding)
  111 |      * without launching a browser. Included to demonstrate full-pyramid coverage in an interview context.
  112 |      */
  113 | 
  114 |     test('should calculate 0% CMHC premium for down payment >= 20% vs 3.1% for 10% down', async () => {
  115 |         expect(calculateCMHCPremium(500_000, 100_000)).toBe(0); // 20% down
  116 |         expect(calculateCMHCPremium(500_000, 50_000)).toBeCloseTo(450_000 * 0.031, 2); // 10% down
  117 |     });
  118 | 
  119 |     test('should enforce minimum down payment tiers ($500K threshold & $1M+ threshold)', async () => {
  120 |         expect(calculateMinimumDownPayment(400_000)).toBe(20_000); // 5% under $500K
  121 |         expect(calculateMinimumDownPayment(800_000)).toBe(55_000); // Blended 5% + 10%
  122 |         expect(calculateMinimumDownPayment(1_200_000)).toBe(240_000); // 20% for $1M+
  123 |     });
  124 | 
  125 |     test('should calculate Canadian monthly payment using semi-annual compounding', async () => {
  126 |         const payment = calculateCanadianMonthlyPayment(400_000, 5.24, 25);
  127 |         expect(payment).toMatch(/^\$[\d,]+\.\d{2}$/);
  128 |     });
  129 | });
  130 | 
  131 | 
  132 | 
```