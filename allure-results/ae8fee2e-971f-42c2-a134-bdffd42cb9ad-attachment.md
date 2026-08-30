# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/perch-mortgage-calculator/perch-calculator.spec.ts >> Perch Mortgage Calculator — Page Load & Widget Rendering >> should display input fields for core mortgage parameters
- Location: tests/perch-mortgage-calculator/perch-calculator.spec.ts:70:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.perch-widget').getByLabel(/property value/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.perch-widget').getByLabel(/property value/i)

```

```yaml
- link "Skip to content":
  - /url: "#content"
- banner:
  - heading "🔎 Try our FREE mortgage search engine" [level=2]:
    - link "🔎 Try our FREE mortgage search engine":
      - /url: https://bit.ly/compare-mortgage-rates
  - link "Search now":
    - /url: https://myperch.io/tools/pathfinder/?utm_source=myperch.io&utm_medium=banner&utm_campaign=site-banner
  - link:
    - /url: https://myperch.io/home/
    - img
  - navigation "Menu":
    - list:
      - listitem:
        - text: Solutions
        - button "Open Solutions"
      - listitem:
        - text: Tools
        - button "Open Tools"
      - listitem:
        - text: Learn
        - button "Open Learn"
      - listitem:
        - text: About
        - button "Open About"
      - listitem:
        - link "Login":
          - /url: https://app.myperch.io/auth/sign-in
      - listitem:
        - link "Signup":
          - /url: https://app.myperch.io/auth/sign-up
- main:
  - heading "Mortgage calculator" [level=1]
  - paragraph: "Last updated: December 13, 2023"
  - iframe
  - heading "What is a mortgage calculator?" [level=2]
  - paragraph: Use the mortgage payment calculator to run different scenarios and find out how much your mortgage payment will be. Customize variables such as the down payment amount, mortgage rate, payment frequency, amortization, and choose between fixed or variable rate, to see the effects on your mortgage payment in Canada.
  - paragraph: Before buying a property, it’s important to understand your carrying costs to ensure you can afford to commit to the purchase. This mortgage calculator will help you visualize your mortgage balance over time and offer insights on how to minimize the amount of interest you pay by making prepayments on your mortgage principal.
  - paragraph:
    - text: "Disclaimer: Perch does not guarantee the accuracy of these results and should not be treated as a recommendation. Consult a professional prior to making any decisions as it relates to your current or future real estate transactions. Please refer to our"
    - link "Terms of Use":
      - /url: https://myperch.io/terms-of-use
    - text: for more information.
  - heading "How do I use the mortgage payment calculator?" [level=2]
  - paragraph: To make this calculator simple to use, we’ve filled in some of the fields already. You can modify each field with your own information to calculate your mortgage payment. Try changing different fields to see how it increases or decreases your payment amount.
  - paragraph: "Property value: Add your current property value, your purchase price, or the estimated purchase price of a listing you’re considering making an offer on."
  - paragraph: "Down payment: This is the amount of savings you currently have that can go towards your purchase. If you are using this calculator on a property you already own, you can put the amount of money you have already paid down in this field."
  - paragraph: "Mortgage rate: By default, we’ve already included today’s 5-year fixed mortgage rate from Perch in this field. If you have another mortgage offer you would like to use, you can adjust the mortgage rate and mortgage type."
  - paragraph: "2nd mortgage: A second mortgage is a second loan that you take on your home. If you’re not sure what this is, you can ignore this field."
  - paragraph:
    - text: "Mortgage rate type: Mortgages are either fixed or variable. You can read more about the differences between fixed mortgages and variable mortgages"
    - link "here":
      - /url: https://myperch.io/variable-mortgage-rate-vs-fixed-mortgage-rate/
    - text: .
  - paragraph: "Payment frequency: The most common payment frequency is monthly, however you can change the frequency based on your preference for managing your household budget."
  - paragraph: "Amortization: This is the number of years it will take for you to fully pay off your mortgage if you make your regular mortgage payments without prepaying."
  - heading "Is it free to use this mortgage calculator?" [level=2]
  - paragraph: Yes. Our mortgage calculator is completely free to use, along with all of our other calculators, rate comparison charts and articles.
  - heading "Why did we build this mortgage calculator?" [level=2]
  - paragraph: The mortgage calculator is an important tool to help you with understanding exactly what you can afford. Buying a home can be a daunting and financially intimidating task, so we have built this simple tool so you can see exactly how it will impact your monthly, semi-monthly, bi-weekly or weekly household budget. As you go through the house-hunting process, you can bookmark this page to quickly calculate the mortgage payment on any potential house purchase. Even if you’re not currently looking at properties, you can use this calculator for any property value amount just to see what the mortgage payment is like. An online mortgage affordability calculator can help reduce unwelcome surprises to your budget later.
  - heading "How does this mortgage calculator work?" [level=2]
  - paragraph: You can use the mortgage payment calculator to run different scenarios and find out how much your mortgage payment will be. You also have the option to customize variables such as the down payment amount, mortgage rate, payment frequency, amortization, and choose between fixed or variable rate, to see the effects on your mortgage payment in Canada. You will be provided insights on how to minimize the amount of interest you pay by making prepayments on your mortgage principal.
  - heading "How do I calculate my mortgage payment?" [level=2]
  - paragraph: "The mortgage payment formula includes these key numbers:"
  - paragraph: "Total mortgage amount: This is the amount you are borrowing from the lender when you originally start your home loan, also known as the principal. It’s the price you paid (or plan to pay) on a property, less your down payment plus any applicable mortgage loan (or CMHC) insurance premiums."
  - paragraph: "Amortization period: The amortization period is the total length of time it takes you to pay off the entire loan. A typical mortgage in Canada has a 25-year amortization period. You can save money and reduce the amount of interest you pay on a mortgage by making prepayments to pay off your loan faster."
  - text: "Mortgage rate: The mortgage rate is the rate of interest charged on a mortgage for a particular term (usually 5 years), and is set by the lender. A mortgage rate can be fixed, meaning it stays the same throughout the term, or variable, which means it can fluctuate with a benchmark interest rate."
  - paragraph
  - paragraph: Learn more about mortgage payments and interest rates on other popular amounts
  - paragraph:
    - link "$400,000 mortgage":
      - /url: /400000-mortgage/
  - paragraph:
    - link "$500,000 mortgage":
      - /url: /500000-mortgage/
  - paragraph:
    - link "$700,000 mortgage":
      - /url: /700000-mortgage/
  - paragraph:
    - link "$1,000,000 mortgage":
      - /url: /1000000-mortgage/
- contentinfo:
  - heading "Our tools and calculators" [level=2]
  - list:
    - listitem:
      - link "Perch Pathfinder":
        - /url: /tools/pathfinder/
    - listitem:
      - link "Mortgage Calculator":
        - /url: /tools/mortgage-payment-calculator/
    - listitem:
      - link "Mortgage Penalty Calculator":
        - /url: /tools/penalty-calculator/
    - listitem:
      - link "Mortgage Refinance Calculator":
        - /url: /tools/mortgage-refinance-calculator/
  - list:
    - listitem:
      - link "First Time Home Buyer Calculator":
        - /url: /tools/firsttime-homebuyer-incentive-benefit-calculator/
    - listitem:
      - link "Mortgage Affordability Calculator":
        - /url: /tools/mortgage-affordability-calculator/
    - listitem:
      - link "Rent vs Buy Calculator":
        - /url: /tools/rentvsbuy/
  - list:
    - listitem:
      - link "Closing Cost Calculator":
        - /url: /tools/closingcostcalculator/
    - listitem:
      - link "Land Transfer Tax Calculator":
        - /url: /tools/land-transfer-tax-calculator/
    - listitem:
      - link "Home Renovation Refinancing Calculator":
        - /url: /tools/home-renovation-calculator/
  - button "Locations" [expanded]
  - button "Regional tools" [expanded]
  - button "Popular topics" [expanded]
  - list:
    - listitem: Proudly Canadian
    - listitem: 200 Bay St, North Tower Suite 1200, Toronto, Ontario, M5J 2J2
    - listitem:
      - link "support@myperch.io":
        - /url: mailto:support@myperch.io
    - listitem:
      - link "1-844-415-8263":
        - /url: tel:18444158263
  - list:
    - listitem:
      - link "Home Buyers":
        - /url: /home-buyers/
    - listitem:
      - link "Homeowners":
        - /url: /homeowners/
  - link "Google Reviews Powered by Google 4.9":
    - /url: https://goo.gl/maps/w5HkfRGrmRP3Xfdi9
    - heading "Google Reviews" [level=3]
    - paragraph: "4.9"
  - list:
    - listitem:
      - link "Mortgage rates":
        - /url: /mortgage-rates/
    - listitem:
      - link "About":
        - /url: /about/
    - listitem:
      - link "FAQs":
        - /url: /faq/
    - listitem:
      - link "Mortgage glossary":
        - /url: /mortgage-glossary/
    - listitem:
      - link "Perch help center":
        - /url: https://help.myperch.io/en/
  - iframe
  - heading "Subscribe" [level=4]
  - paragraph: Stay up to date on mortgage rates with our monthly newsletter
  - textbox "Enter your email"
  - button "I'm in!"
  - paragraph:
    - emphasis: You’ll hear from us once a month, and can opt out anytime
  - list:
    - listitem: © Perch
    - listitem:
      - link "Terms of Use":
        - /url: /terms-of-use
    - listitem:
      - link "Privacy Policy":
        - /url: /privacy-policy
    - listitem: Perch Mortgage Brokerage ON#13263 | BC#301147 | AB | SK#509194 | NS#3000603 | NB#230065443 | QC#608776 | PEI | YK | NWT | NU
- text: desktop
- button "Open Intercom Messenger":
  - img
  - img
```

# Test source

```ts
  1   | import { test, expect } from './fixtures/base';
  2   | import {
  3   |     STANDARD_INSURED,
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
  62  |     test('should load the calculator page with correct heading', async ({ perchCalculator }) => {
  63  |         await perchCalculator.verifyPageLoaded();
  64  |     });
  65  | 
  66  |     test('should render the embedded calculator widget', async ({ perchCalculator }) => {
  67  |         await expect(perchCalculator.widgetContainer).toBeVisible();
  68  |     });
  69  | 
  70  |     test('should display input fields for core mortgage parameters', async ({ perchCalculator }) => {
> 71  |         await expect(perchCalculator.propertyValueInput).toBeVisible();
      |                                                          ^ Error: expect(locator).toBeVisible() failed
  72  |         await expect(perchCalculator.downPaymentInput).toBeVisible();
  73  |         await expect(perchCalculator.mortgageRateInput).toBeVisible();
  74  |     });
  75  | });
  76  | 
  77  | test.describe('Perch Mortgage Calculator — Core Payment Calculation', () => {
  78  |     test.beforeEach(async ({ perchCalculator }) => {
  79  |         await perchCalculator.goto();
  80  |     });
  81  | 
  82  |     test('should calculate monthly payment for a standard insured mortgage (10% down)', async ({ perchCalculator }) => {
  83  |         // Arrange: 10% down on $500K = $450K mortgage + CMHC insurance
  84  |         await perchCalculator.fillCalculator(STANDARD_INSURED);
  85  | 
  86  |         // Assert: widget shows a payment result (we verify it's non-empty and contains $)
  87  |         const payment = await perchCalculator.getPaymentAmount();
  88  |         expect(payment).toContain('$');
  89  |         expect(payment.length).toBeGreaterThan(1);
  90  |     });
  91  | 
  92  |     test('should calculate monthly payment for a conventional mortgage (20% down, no insurance)', async ({ perchCalculator }) => {
  93  |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  94  | 
  95  |         const payment = await perchCalculator.getPaymentAmount();
  96  |         expect(payment).toContain('$');
  97  |     });
  98  | 
  99  |     test('should calculate payment for minimum down payment scenario (5%)', async ({ perchCalculator }) => {
  100 |         await perchCalculator.fillCalculator(MINIMUM_DOWN_PAYMENT);
  101 | 
  102 |         const payment = await perchCalculator.getPaymentAmount();
  103 |         expect(payment).toContain('$');
  104 |     });
  105 | 
  106 |     test('should calculate payment for high-value property with blended minimum down', async ({ perchCalculator }) => {
  107 |         // $800K property: 5% on first $500K ($25K) + 10% on $300K ($30K) = $55K min
  108 |         await perchCalculator.fillCalculator(HIGH_VALUE_BLENDED);
  109 | 
  110 |         const payment = await perchCalculator.getPaymentAmount();
  111 |         expect(payment).toContain('$');
  112 |     });
  113 | 
  114 |     test('should calculate payment for million-dollar property', async ({ perchCalculator }) => {
  115 |         await perchCalculator.fillCalculator(MILLION_DOLLAR);
  116 | 
  117 |         const payment = await perchCalculator.getPaymentAmount();
  118 |         expect(payment).toContain('$');
  119 |     });
  120 | });
  121 | 
  122 | test.describe('Perch Mortgage Calculator — Input Interaction & Reactivity', () => {
  123 |     test.beforeEach(async ({ perchCalculator }) => {
  124 |         await perchCalculator.goto();
  125 |     });
  126 | 
  127 |     test('should update payment when property value changes', async ({ perchCalculator }) => {
  128 |         // Set initial values
  129 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  130 |         const initialPayment = await perchCalculator.getPaymentAmount();
  131 | 
  132 |         // Change property value to something higher
  133 |         await perchCalculator.setPropertyValue('750000');
  134 | 
  135 |         // Payment should be different (higher principal = higher payment)
  136 |         // Allow brief delay for reactive update
  137 |         await perchCalculator.page.waitForTimeout(500);
  138 |         const updatedPayment = await perchCalculator.getPaymentAmount();
  139 |         expect(initialPayment).not.toEqual(updatedPayment);
  140 |     });
  141 | 
  142 |     test('should update payment when interest rate changes', async ({ perchCalculator }) => {
  143 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  144 |         const initialPayment = await perchCalculator.getPaymentAmount();
  145 | 
  146 |         // Increase rate significantly
  147 |         await perchCalculator.setMortgageRate('7.50');
  148 | 
  149 |         await perchCalculator.page.waitForTimeout(500);
  150 |         const updatedPayment = await perchCalculator.getPaymentAmount();
  151 |         expect(initialPayment).not.toEqual(updatedPayment);
  152 |     });
  153 | 
  154 |     test('should show different payment for variable vs fixed rate', async ({ perchCalculator }) => {
  155 |         // Fill with fixed rate baseline
  156 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  157 |         const fixedPayment = await perchCalculator.getPaymentAmount();
  158 | 
  159 |         // Switch to variable at a different rate
  160 |         await perchCalculator.fillCalculator(VARIABLE_RATE);
  161 |         const variablePayment = await perchCalculator.getPaymentAmount();
  162 | 
  163 |         // Payments should differ since the rates differ
  164 |         expect(fixedPayment).not.toEqual(variablePayment);
  165 |     });
  166 | 
  167 |     test('should show different payment for bi-weekly vs monthly frequency', async ({ perchCalculator }) => {
  168 |         // Monthly baseline
  169 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  170 |         const monthlyPayment = await perchCalculator.getPaymentAmount();
  171 | 
```