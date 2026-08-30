# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/perch-mortgage-calculator/perch-calculator.spec.ts >> Perch Mortgage Calculator — Core Payment Calculation (UI) >> should update payment reactively when property value changes
- Location: tests/perch-mortgage-calculator/perch-calculator.spec.ts:125:9

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 2082
Received:   2082
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - banner [ref=e3]:
    - generic [ref=e5]:
      - heading "🔎 Try our FREE mortgage search engine" [level=2] [ref=e8]:
        - link "🔎 Try our FREE mortgage search engine" [ref=e9] [cursor=pointer]:
          - /url: https://bit.ly/compare-mortgage-rates
      - link "Search now" [ref=e13] [cursor=pointer]:
        - /url: https://myperch.io/tools/pathfinder/?utm_source=myperch.io&utm_medium=banner&utm_campaign=site-banner
        - generic [ref=e15]: Search now
    - generic [ref=e18]:
      - link [ref=e22] [cursor=pointer]:
        - /url: https://myperch.io/home/
        - img [ref=e23]
      - navigation "Menu" [ref=e32]:
        - generic "Menu Toggle" [ref=e33]:
          - list [ref=e34]:
            - listitem [ref=e35]:
              - generic [ref=e36]:
                - generic [ref=e38]: Solutions
                - button "Open Solutions" [ref=e39]:
                  - generic [ref=e40]:
                    - img [ref=e41]
                    - generic [ref=e43]: Open Solutions
            - listitem [ref=e44]:
              - generic [ref=e45]:
                - generic [ref=e47]: Tools
                - button "Open Tools" [ref=e48]:
                  - generic [ref=e49]:
                    - img [ref=e50]
                    - generic [ref=e52]: Open Tools
            - listitem [ref=e53]:
              - generic [ref=e54]:
                - generic [ref=e56]: Learn
                - button "Open Learn" [ref=e57]:
                  - generic [ref=e58]:
                    - img [ref=e59]
                    - generic [ref=e61]: Open Learn
            - listitem [ref=e62]:
              - generic [ref=e63]:
                - generic [ref=e65]: About
                - button "Open About" [ref=e66]:
                  - generic [ref=e67]:
                    - img [ref=e68]
                    - generic [ref=e70]: Open About
            - listitem [ref=e71]:
              - link "Login" [ref=e73] [cursor=pointer]:
                - /url: https://app.myperch.io/auth/sign-in
                - generic [ref=e74]: Login
            - listitem [ref=e75]:
              - link "Signup" [ref=e77] [cursor=pointer]:
                - /url: https://app.myperch.io/auth/sign-up
                - generic [ref=e78]: Signup
      - text: 
  - main [ref=e79]:
    - generic [ref=e81]:
      - generic [ref=e90]:
        - heading "Mortgage calculator" [level=1] [ref=e93]
        - paragraph [ref=e97]: "Last updated: December 13, 2023"
      - iframe [active] [ref=e105]:
        - generic [ref=f1e4]:
          - generic [ref=f1e7]:
            - generic [ref=f1e9]:
              - generic [ref=f1e13]:
                - heading "Mortgage Payment" [level=5] [ref=f1e14]
                - generic [ref=f1e15]: Calculate your mortgage payment based on your property price, down payment, and interest rate.
              - generic [ref=f1e22]:
                - generic [ref=f1e25]:
                  - generic [ref=f1e26]:
                    - text: Purchase Price
                    - superscript [ref=f1e27]: "*"
                  - textbox "Purchase Price" [ref=f1e32]: "900000"
                - generic [ref=f1e35]:
                  - generic [ref=f1e36]:
                    - text: Down Payment
                    - superscript [ref=f1e37]: "*"
                  - textbox "Down Payment" [ref=f1e40]: "20"
                  - paragraph [ref=f1e43]: $100,000
                - generic [ref=f1e45]:
                  - generic [ref=f1e48]:
                    - generic [ref=f1e49]: Rate
                    - textbox "Rate" [active] [ref=f1e52]: "5.24"
                  - generic [ref=f1e59]:
                    - checkbox "Use today's lowest rates" [ref=f1e60]
                    - generic [ref=f1e61]: Use today's lowest rates
                - generic [ref=f1e64]:
                  - generic [ref=f1e65]: Amortization
                  - combobox "Amortization" [ref=f1e66]:
                    - option "15 Years"
                    - option "20 Years"
                    - option "25 Years" [selected]
                    - option "30 Years"
            - generic [ref=f1e68]:
              - generic [ref=f1e69]:
                - generic [ref=f1e70]: Mortgage Payment
                - generic [ref=f1e71]: $2,082
                - combobox [ref=f1e79]:
                  - option "Weekly"
                  - option "Bi-weekly"
                  - option "Monthly" [selected]
                  - option "Semi-monthly"
              - heading "Breakdown over 5 years" [ref=f1e83]:
                - button "Breakdown over 5 years" [ref=f1e84] [cursor=pointer]:
                  - generic [ref=f1e85]: Breakdown over 5 years
              - generic [ref=f1e90]:
                - img "Equifax" [ref=f1e93]
                - generic [ref=f1e94]:
                  - generic [ref=f1e95]: Get Pre-Approved, Impact-Free.
                  - generic [ref=f1e96]: Your credit score is protected when rate shopping with Perch, thanks to our Equifax Soft Credit Checks.
              - button "Get Qualified Now" [ref=f1e100] [cursor=pointer]
          - button "Disclosure" [ref=f1e106] [cursor=pointer]: Disclosure
      - generic [ref=e111]:
        - heading "What is a mortgage calculator?" [level=2] [ref=e112]
        - paragraph [ref=e113]: Use the mortgage payment calculator to run different scenarios and find out how much your mortgage payment will be. Customize variables such as the down payment amount, mortgage rate, payment frequency, amortization, and choose between fixed or variable rate, to see the effects on your mortgage payment in Canada.
        - paragraph [ref=e114]: Before buying a property, it’s important to understand your carrying costs to ensure you can afford to commit to the purchase. This mortgage calculator will help you visualize your mortgage balance over time and offer insights on how to minimize the amount of interest you pay by making prepayments on your mortgage principal.
        - paragraph [ref=e115]:
          - generic [ref=e116]:
            - text: "Disclaimer: Perch does not guarantee the accuracy of these results and should not be treated as a recommendation. Consult a professional prior to making any decisions as it relates to your current or future real estate transactions. Please refer to our"
            - link "Terms of Use" [ref=e117] [cursor=pointer]:
              - /url: https://myperch.io/terms-of-use
            - text: for more information.
        - heading "How do I use the mortgage payment calculator?" [level=2] [ref=e118]
        - paragraph [ref=e119]: To make this calculator simple to use, we’ve filled in some of the fields already. You can modify each field with your own information to calculate your mortgage payment. Try changing different fields to see how it increases or decreases your payment amount.
        - paragraph [ref=e120]: "Property value: Add your current property value, your purchase price, or the estimated purchase price of a listing you’re considering making an offer on."
        - paragraph [ref=e121]: "Down payment: This is the amount of savings you currently have that can go towards your purchase. If you are using this calculator on a property you already own, you can put the amount of money you have already paid down in this field."
        - paragraph [ref=e122]: "Mortgage rate: By default, we’ve already included today’s 5-year fixed mortgage rate from Perch in this field. If you have another mortgage offer you would like to use, you can adjust the mortgage rate and mortgage type."
        - paragraph [ref=e123]: "2nd mortgage: A second mortgage is a second loan that you take on your home. If you’re not sure what this is, you can ignore this field."
        - paragraph [ref=e124]:
          - text: "Mortgage rate type: Mortgages are either fixed or variable. You can read more about the differences between fixed mortgages and variable mortgages"
          - link "here" [ref=e125] [cursor=pointer]:
            - /url: https://myperch.io/variable-mortgage-rate-vs-fixed-mortgage-rate/
          - text: .
        - paragraph [ref=e126]: "Payment frequency: The most common payment frequency is monthly, however you can change the frequency based on your preference for managing your household budget."
        - paragraph [ref=e127]: "Amortization: This is the number of years it will take for you to fully pay off your mortgage if you make your regular mortgage payments without prepaying."
        - heading "Is it free to use this mortgage calculator?" [level=2] [ref=e128]
        - paragraph [ref=e129]: Yes. Our mortgage calculator is completely free to use, along with all of our other calculators, rate comparison charts and articles.
        - heading "Why did we build this mortgage calculator?" [level=2] [ref=e130]
        - paragraph [ref=e131]: The mortgage calculator is an important tool to help you with understanding exactly what you can afford. Buying a home can be a daunting and financially intimidating task, so we have built this simple tool so you can see exactly how it will impact your monthly, semi-monthly, bi-weekly or weekly household budget. As you go through the house-hunting process, you can bookmark this page to quickly calculate the mortgage payment on any potential house purchase. Even if you’re not currently looking at properties, you can use this calculator for any property value amount just to see what the mortgage payment is like. An online mortgage affordability calculator can help reduce unwelcome surprises to your budget later.
        - heading "How does this mortgage calculator work?" [level=2] [ref=e132]
        - paragraph [ref=e133]: You can use the mortgage payment calculator to run different scenarios and find out how much your mortgage payment will be. You also have the option to customize variables such as the down payment amount, mortgage rate, payment frequency, amortization, and choose between fixed or variable rate, to see the effects on your mortgage payment in Canada. You will be provided insights on how to minimize the amount of interest you pay by making prepayments on your mortgage principal.
        - heading "How do I calculate my mortgage payment?" [level=2] [ref=e134]
        - paragraph [ref=e135]: "The mortgage payment formula includes these key numbers:"
        - paragraph [ref=e136]: "Total mortgage amount: This is the amount you are borrowing from the lender when you originally start your home loan, also known as the principal. It’s the price you paid (or plan to pay) on a property, less your down payment plus any applicable mortgage loan (or CMHC) insurance premiums."
        - paragraph [ref=e137]: "Amortization period: The amortization period is the total length of time it takes you to pay off the entire loan. A typical mortgage in Canada has a 25-year amortization period. You can save money and reduce the amount of interest you pay on a mortgage by making prepayments to pay off your loan faster."
        - text: "Mortgage rate: The mortgage rate is the rate of interest charged on a mortgage for a particular term (usually 5 years), and is set by the lender. A mortgage rate can be fixed, meaning it stays the same throughout the term, or variable, which means it can fluctuate with a benchmark interest rate."
        - paragraph
      - generic [ref=e143]:
        - paragraph [ref=e144]: Learn more about mortgage payments and interest rates on other popular amounts
        - paragraph [ref=e145]:
          - link "$400,000 mortgage" [ref=e146] [cursor=pointer]:
            - /url: /400000-mortgage/
        - paragraph [ref=e147]:
          - link "$500,000 mortgage" [ref=e148] [cursor=pointer]:
            - /url: /500000-mortgage/
        - paragraph [ref=e149]:
          - link "$700,000 mortgage" [ref=e150] [cursor=pointer]:
            - /url: /700000-mortgage/
        - paragraph [ref=e151]:
          - link "$1,000,000 mortgage" [ref=e152] [cursor=pointer]:
            - /url: /1000000-mortgage/
  - contentinfo [ref=e153]:
    - generic [ref=e156]:
      - heading "Our tools and calculators" [level=2] [ref=e161]
      - generic [ref=e162]:
        - list [ref=e166]:
          - listitem [ref=e167]:
            - link "Perch Pathfinder" [ref=e168] [cursor=pointer]:
              - /url: /tools/pathfinder/
              - img [ref=e170]
              - generic [ref=e172]: Perch Pathfinder
          - listitem [ref=e173]:
            - link "Mortgage Calculator" [ref=e174] [cursor=pointer]:
              - /url: /tools/mortgage-payment-calculator/
              - img [ref=e176]
              - generic [ref=e178]: Mortgage Calculator
          - listitem [ref=e179]:
            - link "Mortgage Penalty Calculator" [ref=e180] [cursor=pointer]:
              - /url: /tools/penalty-calculator/
              - img [ref=e182]
              - generic [ref=e184]: Mortgage Penalty Calculator
          - listitem [ref=e185]:
            - link "Mortgage Refinance Calculator" [ref=e186] [cursor=pointer]:
              - /url: /tools/mortgage-refinance-calculator/
              - img [ref=e188]
              - generic [ref=e190]: Mortgage Refinance Calculator
        - list [ref=e194]:
          - listitem [ref=e195]:
            - link "First Time Home Buyer Calculator" [ref=e196] [cursor=pointer]:
              - /url: /tools/firsttime-homebuyer-incentive-benefit-calculator/
              - img [ref=e198]
              - generic [ref=e200]: First Time Home Buyer Calculator
          - listitem [ref=e201]:
            - link "Mortgage Affordability Calculator" [ref=e202] [cursor=pointer]:
              - /url: /tools/mortgage-affordability-calculator/
              - img [ref=e204]
              - generic [ref=e206]: Mortgage Affordability Calculator
          - listitem [ref=e207]:
            - link "Rent vs Buy Calculator" [ref=e208] [cursor=pointer]:
              - /url: /tools/rentvsbuy/
              - img [ref=e210]
              - generic [ref=e212]: Rent vs Buy Calculator
        - list [ref=e216]:
          - listitem [ref=e217]:
            - link "Closing Cost Calculator" [ref=e218] [cursor=pointer]:
              - /url: /tools/closingcostcalculator/
              - img [ref=e220]
              - generic [ref=e222]: Closing Cost Calculator
          - listitem [ref=e223]:
            - link "Land Transfer Tax Calculator" [ref=e224] [cursor=pointer]:
              - /url: /tools/land-transfer-tax-calculator/
              - img [ref=e226]
              - generic [ref=e228]: Land Transfer Tax Calculator
          - listitem [ref=e229]:
            - link "Home Renovation Refinancing Calculator" [ref=e230] [cursor=pointer]:
              - /url: /tools/home-renovation-calculator/
              - img [ref=e232]
              - generic [ref=e234]: Home Renovation Refinancing Calculator
      - generic [ref=e236]:
        - button "Locations" [expanded] [ref=e241] [cursor=pointer]:
          - img [ref=e244]
          - text: Locations
        - button "Regional tools" [expanded] [ref=e250] [cursor=pointer]:
          - img [ref=e253]
          - text: Regional tools
        - button "Popular topics" [expanded] [ref=e259] [cursor=pointer]:
          - img [ref=e262]
          - text: Popular topics
    - generic [ref=e275]:
      - list [ref=e280]:
        - listitem [ref=e281]:
          - img [ref=e283]
          - generic [ref=e285]: Proudly Canadian
        - listitem [ref=e286]:
          - img [ref=e288]
          - generic [ref=e290]: 200 Bay St, North Tower Suite 1200, Toronto, Ontario, M5J 2J2
        - listitem [ref=e291]:
          - img [ref=e293]
          - link "support@myperch.io" [ref=e296] [cursor=pointer]:
            - /url: mailto:support@myperch.io
        - listitem [ref=e297]:
          - link "1-844-415-8263" [ref=e298] [cursor=pointer]:
            - /url: tel:18444158263
            - img [ref=e300]
            - generic [ref=e302]: 1-844-415-8263
      - generic [ref=e304]:
        - list [ref=e307]:
          - listitem [ref=e308]:
            - link "Home Buyers" [ref=e309] [cursor=pointer]:
              - /url: /home-buyers/
              - generic [ref=e310]: Home Buyers
          - listitem [ref=e311]:
            - link "Homeowners" [ref=e312] [cursor=pointer]:
              - /url: /homeowners/
              - generic [ref=e313]: Homeowners
        - link "Google Reviews Powered by Google 4.9" [ref=e316] [cursor=pointer]:
          - /url: https://goo.gl/maps/w5HkfRGrmRP3Xfdi9
          - generic [ref=e317]:
            - heading "Google Reviews" [level=3] [ref=e318]
            - paragraph [ref=e319]:
              - generic "Powered by Google" [ref=e320]
              - text: "4.9"
      - generic [ref=e334]:
        - list [ref=e337]:
          - listitem [ref=e338]:
            - link "Mortgage rates" [ref=e339] [cursor=pointer]:
              - /url: /mortgage-rates/
              - generic [ref=e340]: Mortgage rates
          - listitem [ref=e341]:
            - link "About" [ref=e342] [cursor=pointer]:
              - /url: /about/
              - generic [ref=e343]: About
          - listitem [ref=e344]:
            - link "FAQs" [ref=e345] [cursor=pointer]:
              - /url: /faq/
              - generic [ref=e346]: FAQs
          - listitem [ref=e347]:
            - link "Mortgage glossary" [ref=e348] [cursor=pointer]:
              - /url: /mortgage-glossary/
              - generic [ref=e349]: Mortgage glossary
          - listitem [ref=e350]:
            - link "Perch help center" [ref=e351] [cursor=pointer]:
              - /url: https://help.myperch.io/en/
              - generic [ref=e352]: Perch help center
        - iframe [ref=e356]:
          - generic [ref=f4e2]:
            - generic [ref=f4e3]:
              - img [ref=f4e4]
              - button "Follow" [ref=f4e8] [cursor=pointer]
            - generic [ref=f4e9]: 8,937
      - generic [ref=e358]:
        - heading "Subscribe" [level=4] [ref=e361]
        - paragraph [ref=e364]: Stay up to date on mortgage rates with our monthly newsletter
        - generic [ref=e369]:
          - generic [ref=e370]:
            - textbox "Enter your email" [ref=e371]
            - button "I'm in!" [ref=e372]
          - textbox [ref=e374]
        - paragraph [ref=e377]:
          - emphasis [ref=e378]: You’ll hear from us once a month, and can opt out anytime
    - list [ref=e389]:
      - listitem [ref=e390]:
        - generic [ref=e391]: © Perch
      - listitem [ref=e392]:
        - link "Terms of Use" [ref=e393] [cursor=pointer]:
          - /url: /terms-of-use
          - generic [ref=e394]: Terms of Use
      - listitem [ref=e395]:
        - link "Privacy Policy" [ref=e396] [cursor=pointer]:
          - /url: /privacy-policy
          - generic [ref=e397]: Privacy Policy
      - listitem [ref=e398]:
        - generic [ref=e399]: Perch Mortgage Brokerage ON#13263 | BC#301147 | AB | SK#509194 | NS#3000603 | NB#230065443 | QC#608776 | PEI | YK | NWT | NU
  - generic [ref=e400]: desktop
  - iframe [ref=e401]:
    
  - button "Open Intercom Messenger" [ref=e402] [cursor=pointer]:
    - img [ref=e404]
    - generic:
      - img
```

# Test source

```ts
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
  81  |         // Arrange: 10% down on $500K property
  82  |         // Mortgage: $450K + CMHC insurance (3.1% = ~$13,950) = ~$463,950 financed
  83  |         // Over 25 years at 5.24%, monthly payment should be approximately $2,650-$2,750
  84  |         await perchCalculator.fillCalculator(STANDARD_INSURED);
  85  | 
  86  |         // Assert: widget shows a formatted payment result AND it's in reasonable range
  87  |         const payment = await perchCalculator.getPaymentAmount();
  88  |         expect(payment).toContain('$');
  89  |         expect(payment.length).toBeGreaterThan(1);
  90  |         
  91  |         // Verify the payment amount is realistic for this scenario
  92  |         // (catches false passes where wrong input format produces garbage values)
  93  |         await perchCalculator.verifyPaymentIsReasonable(2500, 2900);
  94  |     });
  95  | 
  96  |     test('should calculate monthly payment for a conventional mortgage (20% down, no insurance)', async ({ perchCalculator }) => {
  97  |         // Arrange: 20% down on $500K property = $400K financed
  98  |         // Over 25 years at 5.24%, monthly payment should be approximately $2,050-$2,150
  99  |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  100 | 
  101 |         const payment = await perchCalculator.getPaymentAmount();
  102 |         expect(payment).toContain('$');
  103 |         
  104 |         // Verify payment is realistic for conventional (no insurance) scenario
  105 |         // Should be less than insured mortgage payment
  106 |         await perchCalculator.verifyPaymentIsReasonable(2000, 2250);
  107 |     });
  108 | 
  109 |     test('should verify conventional payment is lower than insured payment for same property', async ({ perchCalculator }) => {
  110 |         // Calculate payment with insurance (10% down)
  111 |         await perchCalculator.fillCalculator(STANDARD_INSURED);
  112 |         const insuredPayment = await perchCalculator.getPaymentAmountNumeric();
  113 | 
  114 |         // Reset and calculate without insurance (20% down)
  115 |         await perchCalculator.goto();
  116 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  117 |         const conventionalPayment = await perchCalculator.getPaymentAmountNumeric();
  118 | 
  119 |         // Conventional should be lower because:
  120 |         // 1. No insurance premium
  121 |         // 2. Lower principal ($400K vs $450K+ with insurance)
  122 |         expect(conventionalPayment).toBeLessThan(insuredPayment);
  123 |     });
  124 | 
  125 |     test('should update payment reactively when property value changes', async ({ perchCalculator }) => {
  126 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  127 |         const initialPayment = await perchCalculator.getPaymentAmountNumeric();
  128 | 
  129 |         // Change property value from $500K to $900K with 20% down
  130 |         // New mortgage: $720K (vs $400K before) → payment should increase significantly
  131 |         await perchCalculator.setPropertyValue('900000');
  132 |         await perchCalculator.setDownPayment('20');
  133 | 
  134 |         // Payment should increase because principal increased
  135 |         const updatedPayment = await perchCalculator.waitForPaymentToChange(initialPayment.toString());
  136 |         const updatedNumeric = parseFloat(updatedPayment.replace(/[$,]/g, ''));
  137 |         
> 138 |         expect(updatedNumeric).toBeGreaterThan(initialPayment);
      |                                ^ Error: expect(received).toBeGreaterThan(expected)
  139 |         // Should roughly scale with property value increase (500K→900K = 1.8x)
  140 |         // So payment should increase roughly 1.8x (from ~$2,082 to ~$3,748)
  141 |         expect(updatedNumeric).toBeGreaterThan(initialPayment * 1.5);
  142 |     });
  143 | 
  144 |     test('should update payment when toggling between payment frequencies', async ({ perchCalculator }) => {
  145 |         // Start with monthly payment
  146 |         await perchCalculator.fillCalculator(CONVENTIONAL_NO_INSURANCE);
  147 |         const monthlyPayment = await perchCalculator.getPaymentAmountNumeric();
  148 | 
  149 |         // Switch to bi-weekly and verify payment changes
  150 |         // Bi-weekly payment should be less than monthly (approx. 26 payments vs 12 per year)
  151 |         await perchCalculator.selectPaymentFrequency('Bi-Weekly');
  152 |         const biweeklyPayment = await perchCalculator.getPaymentAmountNumeric();
  153 |         expect(biweeklyPayment).toBeLessThan(monthlyPayment);
  154 |         expect(biweeklyPayment).toBeCloseTo(monthlyPayment * 12 / 26, 0);
  155 | 
  156 |         // Switch to weekly and verify payment is even lower
  157 |         await perchCalculator.selectPaymentFrequency('Weekly');
  158 |         const weeklyPayment = await perchCalculator.getPaymentAmountNumeric();
  159 |         expect(weeklyPayment).toBeLessThan(biweeklyPayment);
  160 |         expect(weeklyPayment).toBeCloseTo(monthlyPayment * 12 / 52, 0);
  161 | 
  162 |         // Switch back to monthly and verify it returns to original value
  163 |         await perchCalculator.selectPaymentFrequency('Monthly');
  164 |         const backToMonthly = await perchCalculator.getPaymentAmountNumeric();
  165 |         expect(backToMonthly).toBeCloseTo(monthlyPayment, 0);
  166 |     });
  167 | });
  168 | 
  169 | test.describe('Perch Mortgage Calculator — Business Rules & Mortgage Math (Unit-Level)', () => {
  170 |     /**
  171 |      * These fast unit tests validate the underlying business rules (CMHC tiers & Canadian compounding)
  172 |      * without launching a browser. Included to demonstrate full-pyramid coverage in an interview context.
  173 |      */
  174 | 
  175 |     test('should calculate 0% CMHC premium for down payment >= 20% vs 3.1% for 10% down', async () => {
  176 |         expect(calculateCMHCPremium(500_000, 100_000)).toBe(0); // 20% down
  177 |         expect(calculateCMHCPremium(500_000, 50_000)).toBeCloseTo(450_000 * 0.031, 2); // 10% down
  178 |     });
  179 | 
  180 |     test('should enforce minimum down payment tiers ($500K threshold & $1M+ threshold)', async () => {
  181 |         expect(calculateMinimumDownPayment(400_000)).toBe(20_000); // 5% under $500K
  182 |         expect(calculateMinimumDownPayment(800_000)).toBe(55_000); // Blended 5% + 10%
  183 |         expect(calculateMinimumDownPayment(1_200_000)).toBe(240_000); // 20% for $1M+
  184 |     });
  185 | 
  186 |     test('should calculate Canadian monthly payment using semi-annual compounding', async () => {
  187 |         const payment = calculateCanadianMonthlyPayment(400_000, 5.24, 25);
  188 |         expect(payment).toMatch(/^\$[\d,]+\.\d{2}$/);
  189 |     });
  190 | });
  191 | 
  192 | 
  193 | 
```