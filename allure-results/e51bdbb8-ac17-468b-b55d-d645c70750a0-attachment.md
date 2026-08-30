# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/perch-mortgage-calculator/perch-calculator.spec.ts >> Perch Mortgage Calculator — Core Payment Calculation (UI) >> should update payment when toggling between payment frequencies
- Location: tests/perch-mortgage-calculator/perch-calculator.spec.ts:144:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.perch-widget iframe').contentFrame().getByRole('combobox', { name: /payment frequency|payment schedule/i })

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
                  - textbox "Purchase Price" [ref=f1e32]: "500000"
                - generic [ref=f1e35]:
                  - generic [ref=f1e36]:
                    - text: Down Payment
                    - superscript [ref=f1e37]: "*"
                  - textbox "Down Payment" [ref=f1e40]: "20"
                  - paragraph [ref=f1e43]: $100,000
                - generic [ref=f1e45]:
                  - generic [ref=f1e48]:
                    - generic [ref=f1e49]: Rate
                    - textbox "Rate" [ref=f1e52]: "5.24"
                  - generic [ref=f1e59]:
                    - checkbox "Use today's lowest rates" [active] [ref=f1e60]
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
  27  |     readonly mortgageRateInput: Locator;
  28  |     readonly amortizationDropdown: Locator;
  29  |     readonly paymentFrequencyDropdown: Locator;
  30  | 
  31  |     // Output / results
  32  |     readonly paymentAmountDisplay: Locator;
  33  | 
  34  |     // Page-level elements
  35  |     readonly pageHeading: Locator;
  36  | 
  37  |     constructor(page: Page) {
  38  |         this.page = page;
  39  | 
  40  |         // Perch renders the actual calculator inside an iframe within .perch-widget
  41  |         this.widgetContainer = page.locator('.perch-widget');
  42  |         this.widgetFrame = page.frameLocator('.perch-widget iframe');
  43  | 
  44  |         // Input fields inside the iframe — matching the rendered accessibility tree names
  45  |         this.propertyValueInput = this.widgetFrame.getByRole('textbox', { name: /purchase price/i });
  46  |         this.downPaymentInput = this.widgetFrame.getByRole('textbox', { name: /down payment/i });
  47  |         this.mortgageRateInput = this.widgetFrame.getByRole('textbox', { name: /rate/i });
  48  |         this.amortizationDropdown = this.widgetFrame.getByRole('combobox', { name: /amortization/i });
  49  |         this.paymentFrequencyDropdown = this.widgetFrame.getByRole('combobox', { name: /payment frequency|payment schedule/i });
  50  | 
  51  |         // Result display inside the iframe — target the element holding the formatted currency result ($2,082)
  52  |         this.paymentAmountDisplay = this.widgetFrame.locator('div').filter({ hasText: /^\$[0-9,]+$/ }).first();
  53  | 
  54  |         // Page heading (outer main document)
  55  |         this.pageHeading = page.getByRole('heading', { name: /mortgage calculator/i, level: 1 });
  56  |     }
  57  | 
  58  |     /**
  59  |      * Navigate to the Perch mortgage calculator page and wait for widget load.
  60  |      */
  61  |     async goto() {
  62  |         await this.page.goto('/tools/mortgage-payment-calculator/', { waitUntil: 'domcontentloaded' });
  63  |         // Wait for the widget container to appear (replaces loading indicator)
  64  |         await this.widgetContainer.waitFor({ state: 'attached', timeout: 15000 });
  65  |         // Wait for the loading indicator text to disappear
  66  |         await expect(
  67  |             this.page.locator('.perch-widget-loading-indicator')
  68  |         ).toBeHidden({ timeout: 15000 });
  69  |     }
  70  | 
  71  |     /**
  72  |      * Fill in the property value field.
  73  |      * Clears existing value first, then types the new value.
  74  |      */
  75  |     async setPropertyValue(value: string) {
  76  |         await test.step(`Set property value to ${value}`, async () => {
  77  |             await this.propertyValueInput.click();
  78  |             await this.propertyValueInput.fill(value);
  79  |             await this.propertyValueInput.press('Tab');
  80  |             // Wait for widget recalculation after input change
  81  |             await this.page.waitForTimeout(500);
  82  |         });
  83  |     }
  84  | 
  85  |     /**
  86  |      * Fill in the down payment field.
  87  |      */
  88  |     async setDownPayment(value: string) {
  89  |         await test.step(`Set down payment to ${value}`, async () => {
  90  |             await this.downPaymentInput.click();
  91  |             await this.downPaymentInput.fill(value);
  92  |             await this.downPaymentInput.press('Tab');
  93  |             // Wait for widget recalculation after input change
  94  |             await this.page.waitForTimeout(500);
  95  |         });
  96  |     }
  97  | 
  98  |     /**
  99  |      * Fill in the mortgage rate field.
  100 |      */
  101 |     async setMortgageRate(rate: string) {
  102 |         await test.step(`Set mortgage rate to ${rate}%`, async () => {
  103 |             const label = this.widgetFrame.locator('label', { hasText: /today's lowest rates/i });
  104 |             if (await label.isVisible().catch(() => false)) {
  105 |                 await label.click();
  106 |             }
  107 |             await this.mortgageRateInput.fill(rate);
  108 |             await this.mortgageRateInput.press('Tab');
  109 |             await this.page.waitForTimeout(500);
  110 |         });
  111 |     }
  112 | 
  113 |     /**
  114 |      * Select an amortization period from the dropdown.
  115 |      */
  116 |     async selectAmortization(years: string) {
  117 |         await test.step(`Select amortization: ${years} years`, async () => {
  118 |             await this.amortizationDropdown.selectOption({ label: `${years} Years` });
  119 |         });
  120 |     }
  121 | 
  122 |     /**
  123 |      * Select a payment frequency (Weekly, Bi-Weekly, Semi-Monthly, Monthly, etc.)
  124 |      */
  125 |     async selectPaymentFrequency(frequency: 'Weekly' | 'Bi-Weekly' | 'Semi-Monthly' | 'Monthly') {
  126 |         await test.step(`Select payment frequency: ${frequency}`, async () => {
> 127 |             await this.paymentFrequencyDropdown.selectOption({ label: frequency });
      |                                                 ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  128 |             // Payment recalculates when frequency changes
  129 |             await this.page.waitForTimeout(500);
  130 |         });
  131 |     }
  132 | 
  133 |     /**
  134 |      * Fill the complete calculator form with all inputs.
  135 |      */
  136 |     async fillCalculator(params: CalculatorInputs) {
  137 |         await test.step('Fill mortgage calculator form', async () => {
  138 |             await this.setPropertyValue(params.propertyValue);
  139 |             await this.setDownPayment(params.downPayment);
  140 |             if (params.mortgageRate) {
  141 |                 await this.setMortgageRate(params.mortgageRate);
  142 |             }
  143 |             if (params.amortization) {
  144 |                 await this.selectAmortization(params.amortization);
  145 |             }
  146 |         });
  147 |     }
  148 | 
  149 |     /**
  150 |      * Get the displayed payment amount text from the results area.
  151 |      */
  152 |     async getPaymentAmount(): Promise<string> {
  153 |         return await test.step('Read payment amount from results', async () => {
  154 |             await expect(this.paymentAmountDisplay).toBeVisible({ timeout: 10000 });
  155 |             return (await this.paymentAmountDisplay.textContent()) ?? '';
  156 |         });
  157 |     }
  158 | 
  159 |     /**
  160 |      * Extract the numeric payment value from the display text.
  161 |      * Returns the numeric value (e.g., "$2,082.50" → 2082.50)
  162 |      */
  163 |     async getPaymentAmountNumeric(): Promise<number> {
  164 |         return await test.step('Extract numeric payment value', async () => {
  165 |             const text = await this.getPaymentAmount();
  166 |             // Remove $ and commas, convert to number
  167 |             const numeric = parseFloat(text.replace(/[$,]/g, ''));
  168 |             if (isNaN(numeric)) {
  169 |                 throw new Error(`Could not parse payment amount as number: "${text}"`);
  170 |             }
  171 |             return numeric;
  172 |         });
  173 |     }
  174 | 
  175 |     /**
  176 |      * Assert that the payment amount is within a reasonable range.
  177 |      * For a $500K property with 20% down over 25 years at ~5.24% rate,
  178 |      * monthly payment should be roughly $2,000-$3,000.
  179 |      * 
  180 |      * This catches cases where bad data was entered (e.g., entering dollar amounts
  181 |      * as percentages, which would result in wildly incorrect payment amounts).
  182 |      */
  183 |     async verifyPaymentIsReasonable(minExpected: number, maxExpected: number) {
  184 |         return await test.step(
  185 |             `Verify payment is reasonable (between $${minExpected} and $${maxExpected})`,
  186 |             async () => {
  187 |                 const payment = await this.getPaymentAmountNumeric();
  188 |                 if (payment < minExpected || payment > maxExpected) {
  189 |                     throw new Error(
  190 |                         `Payment amount $${payment} is outside expected range [$${minExpected} - $${maxExpected}]. ` +
  191 |                         `This suggests bad input data was entered (e.g., dollar amounts instead of percentages).`
  192 |                     );
  193 |                 }
  194 |                 return payment;
  195 |             }
  196 |         );
  197 |     }
  198 | 
  199 |     /**
  200 |      * Assert that the page loaded correctly with the expected heading.
  201 |      */
  202 |     async verifyPageLoaded() {
  203 |         await test.step('Verify calculator page loaded', async () => {
  204 |             await expect(this.pageHeading).toBeVisible();
  205 |             await expect(this.widgetContainer).toBeVisible();
  206 |         });
  207 |     }
  208 | 
  209 |     /**
  210 |      * Assert that the payment result contains the expected text.
  211 |      */
  212 |     async verifyPaymentContains(expectedText: string) {
  213 |         await test.step(`Verify payment result contains: ${expectedText}`, async () => {
  214 |             await expect(this.paymentAmountDisplay).toContainText(expectedText, { timeout: 10000 });
  215 |         });
  216 |     }
  217 | 
  218 |     /**
  219 |      * Wait for the payment amount to change from an initial value.
  220 |      * This actively polls for the new value instead of waiting a fixed timeout.
  221 |      * Useful for verifying reactive updates when form values change.
  222 |      */
  223 |     async waitForPaymentToChange(initialValue: string | number, timeout: number = 10000): Promise<string> {
  224 |         return await test.step('Wait for payment amount to change', async () => {
  225 |             // Normalize initial value to string for comparison
  226 |             const initialStr = typeof initialValue === 'number' ? initialValue.toString() : initialValue;
  227 |             const startTime = Date.now();
```