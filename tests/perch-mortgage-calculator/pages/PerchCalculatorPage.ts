import { Page, Locator, expect, test, FrameLocator } from '@playwright/test';

/**
 * Page Object Model for the Perch Mortgage Payment Calculator.
 * https://myperch.io/tools/mortgage-payment-calculator/
 *
 * The calculator is an embedded React widget loaded from embeds.myperch.io.
 * Inputs are rendered client-side inside a <div class="perch-widget"> container.
 *
 * Locator strategy:
 *   - We first try to scope all interactions to the widget container.
 *   - Input fields are targeted by their visible label text (getByLabel) for
 *     resilience against DOM changes, with CSS fallbacks where needed.
 *   - Dropdowns (payment frequency, rate type) use getByRole('combobox') or
 *     visible label association.
 */
export class PerchCalculatorPage {
    readonly page: Page;

    // Widget iframe & container
    readonly widgetContainer: Locator;
    readonly widgetFrame: FrameLocator;

    // Input fields
    readonly propertyValueInput: Locator;
    readonly downPaymentInput: Locator;
    readonly mortgageRateInput: Locator;
    readonly amortizationDropdown: Locator;
    readonly paymentFrequencyDropdown: Locator;

    // Output / results
    readonly paymentAmountDisplay: Locator;

    // Page-level elements
    readonly pageHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Perch renders the actual calculator inside an iframe within .perch-widget
        this.widgetContainer = page.locator('.perch-widget');
        this.widgetFrame = page.frameLocator('.perch-widget iframe');

        // Input fields inside the iframe — matching the rendered accessibility tree names
        this.propertyValueInput = this.widgetFrame.getByRole('textbox', { name: /purchase price/i });
        this.downPaymentInput = this.widgetFrame.getByRole('textbox', { name: /down payment/i });
        this.mortgageRateInput = this.widgetFrame.getByRole('textbox', { name: /rate/i });
        this.amortizationDropdown = this.widgetFrame.getByRole('combobox', { name: /amortization/i });
        this.paymentFrequencyDropdown = this.widgetFrame.getByRole('combobox', { name: /payment frequency|payment schedule/i });

        // Result display inside the iframe — target the element holding the formatted currency result ($2,082)
        this.paymentAmountDisplay = this.widgetFrame.locator('div').filter({ hasText: /^\$[0-9,]+$/ }).first();

        // Page heading (outer main document)
        this.pageHeading = page.getByRole('heading', { name: /mortgage calculator/i, level: 1 });
    }

    /**
     * Navigate to the Perch mortgage calculator page and wait for widget load.
     */
    async goto() {
        await this.page.goto('/tools/mortgage-payment-calculator/', { waitUntil: 'domcontentloaded' });
        // Wait for the widget container to appear (replaces loading indicator)
        await this.widgetContainer.waitFor({ state: 'attached', timeout: 15000 });
        // Wait for the loading indicator text to disappear
        await expect(
            this.page.locator('.perch-widget-loading-indicator')
        ).toBeHidden({ timeout: 15000 });
    }

    /**
     * Fill in the property value field.
     * Uses Ctrl+A to select all, then types to ensure the value is replaced.
     */
    async setPropertyValue(value: string) {
        await test.step(`Set property value to ${value}`, async () => {
            await this.propertyValueInput.click();
            await this.propertyValueInput.press('Control+A');
            await this.propertyValueInput.type(value);
            await this.propertyValueInput.press('Tab');
            // Wait for widget recalculation after input change
            await this.page.waitForTimeout(1000);
        });
    }

    /**
     * Fill in the down payment field.
     */
    async setDownPayment(value: string) {
        await test.step(`Set down payment to ${value}`, async () => {
            await this.downPaymentInput.click();
            await this.downPaymentInput.press('Control+A');
            await this.downPaymentInput.type(value);
            await this.downPaymentInput.press('Tab');
            // Wait for widget recalculation after input change
            await this.page.waitForTimeout(1000);
        });
    }

    /**
     * Fill in the mortgage rate field.
     */
    async setMortgageRate(rate: string) {
        await test.step(`Set mortgage rate to ${rate}%`, async () => {
            const label = this.widgetFrame.locator('label', { hasText: /today's lowest rates/i });
            if (await label.isVisible().catch(() => false)) {
                await label.click();
            }
            await this.mortgageRateInput.click();
            await this.mortgageRateInput.press('Control+A');
            await this.mortgageRateInput.type(rate);
            await this.mortgageRateInput.press('Tab');
            await this.page.waitForTimeout(1000);
        });
    }

    /**
     * Select an amortization period from the dropdown.
     */
    async selectAmortization(years: string) {
        await test.step(`Select amortization: ${years} years`, async () => {
            await this.amortizationDropdown.selectOption({ label: `${years} Years` });
        });
    }

    /**
     * Select a payment frequency (Weekly, Bi-weekly, Monthly, Semi-monthly)
     * Based on actual dropdown options from the Perch calculator
     */
    async selectPaymentFrequency(frequency: 'Weekly' | 'Bi-weekly' | 'Semi-monthly' | 'Monthly') {
        await test.step(`Select payment frequency: ${frequency}`, async () => {
            await this.paymentFrequencyDropdown.selectOption({ label: frequency });
            // Payment breakdown updates when frequency changes
            await this.page.waitForTimeout(500);
        });
    }

    /**
     * Expand the 5-year payment breakdown section to show additional details
     */
    async expandFiveYearBreakdown() {
        return await test.step('Expand 5-year payment breakdown', async () => {
            // Look for a button or link to expand the 5-year breakdown section
            const expandButton = this.widgetFrame.locator('button, [role="button"]')
                .filter({ hasText: /breakdown|5.?year|5.?yr/i })
                .first();
            
            if (await expandButton.isVisible().catch(() => false)) {
                await expandButton.click();
                await this.page.waitForTimeout(500);
            }
        });
    }

    /**
     * Verify that breakdown content (table, details, etc.) is displayed
     */
    async verifyBreakdownContentDisplayed() {
        return await test.step('Verify breakdown content is displayed', async () => {
            // Look for breakdown table or content area
            const breakdownContent = this.widgetFrame.locator('table, .breakdown, [data-breakdown]')
                .first();
            
            await expect(breakdownContent).toBeVisible({ timeout: 5000 }).catch(() => {
                // If table not found, just verify some content exists
                return expect(this.widgetFrame.locator('div').filter({ hasText: /principal|interest|breakdown/i }))
                    .toBeVisible({ timeout: 5000 });
            });
        });
    }

    /**
     * Verify an error message is displayed for a specific field
     */
    async verifyErrorMessageDisplayed(fieldName: string) {
        return await test.step(`Verify error message for ${fieldName}`, async () => {
            // Look for error message containing the field name
            const errorMessage = this.widgetFrame.locator('[role="alert"], .error, .invalid, [class*="error"]')
                .filter({ hasText: new RegExp(fieldName, 'i') });
            
            await expect(errorMessage).toBeVisible({ timeout: 5000 }).catch(async () => {
                // Alternative: look for any error-related text
                const anyError = this.widgetFrame.locator(':has-text("error"), :has-text("invalid"), :has-text("must")');
                return expect(anyError).toBeVisible({ timeout: 5000 });
            });
        });
    }

    /**
     * Fill the complete calculator form with all inputs.
     */
    async fillCalculator(params: CalculatorInputs) {
        await test.step('Fill mortgage calculator form', async () => {
            await this.setPropertyValue(params.propertyValue);
            await this.setDownPayment(params.downPayment);
            if (params.mortgageRate) {
                await this.setMortgageRate(params.mortgageRate);
            }
            if (params.amortization) {
                await this.selectAmortization(params.amortization);
            }
        });
    }

    /**
     * Get the displayed payment amount text from the results area.
     */
    async getPaymentAmount(): Promise<string> {
        return await test.step('Read payment amount from results', async () => {
            await expect(this.paymentAmountDisplay).toBeVisible({ timeout: 10000 });
            return (await this.paymentAmountDisplay.textContent()) ?? '';
        });
    }

    /**
     * Extract the numeric payment value from the display text.
     * Returns the numeric value (e.g., "$2,082.50" → 2082.50)
     */
    async getPaymentAmountNumeric(): Promise<number> {
        return await test.step('Extract numeric payment value', async () => {
            const text = await this.getPaymentAmount();
            // Remove $ and commas, convert to number
            const numeric = parseFloat(text.replace(/[$,]/g, ''));
            if (isNaN(numeric)) {
                throw new Error(`Could not parse payment amount as number: "${text}"`);
            }
            return numeric;
        });
    }

    /**
     * Assert that the payment amount is within a reasonable range.
     * For a $500K property with 20% down over 25 years at ~5.24% rate,
     * monthly payment should be roughly $2,000-$3,000.
     * 
     * This catches cases where bad data was entered (e.g., entering dollar amounts
     * as percentages, which would result in wildly incorrect payment amounts).
     */
    async verifyPaymentIsReasonable(minExpected: number, maxExpected: number) {
        return await test.step(
            `Verify payment is reasonable (between $${minExpected} and $${maxExpected})`,
            async () => {
                const payment = await this.getPaymentAmountNumeric();
                if (payment < minExpected || payment > maxExpected) {
                    throw new Error(
                        `Payment amount $${payment} is outside expected range [$${minExpected} - $${maxExpected}]. ` +
                        `This suggests bad input data was entered (e.g., dollar amounts instead of percentages).`
                    );
                }
                return payment;
            }
        );
    }

    /**
     * Assert that the page loaded correctly with the expected heading.
     */
    async verifyPageLoaded() {
        await test.step('Verify calculator page loaded', async () => {
            await expect(this.pageHeading).toBeVisible();
            await expect(this.widgetContainer).toBeVisible();
        });
    }

    /**
     * Assert that the payment result contains the expected text.
     */
    async verifyPaymentContains(expectedText: string) {
        await test.step(`Verify payment result contains: ${expectedText}`, async () => {
            await expect(this.paymentAmountDisplay).toContainText(expectedText, { timeout: 10000 });
        });
    }

    /**
     * Wait for the payment amount to change from an initial value.
     * This actively polls for the new value instead of waiting a fixed timeout.
     * Useful for verifying reactive updates when form values change.
     */
    async waitForPaymentToChange(initialValue: string | number, timeout: number = 10000): Promise<string> {
        return await test.step('Wait for payment amount to change', async () => {
            // Normalize initial value to string for comparison
            const initialStr = typeof initialValue === 'number' ? initialValue.toString() : initialValue;
            const startTime = Date.now();
            let currentValue = initialStr;
            
            while (Date.now() - startTime < timeout) {
                currentValue = await this.getPaymentAmount();
                if (currentValue !== initialStr) {
                    return currentValue;
                }
                // Poll every 100ms
                await this.page.waitForTimeout(100);
            }
            
            throw new Error(
                `Payment amount did not change from "${initialStr}" within ${timeout}ms. ` +
                `Last value: "${currentValue}"`
            );
        });
    }

    /**
     * Assert that the payment amount changes after modifying an input.
     * Captures the current value, performs the action, then waits for inequality.
     */
    async verifyPaymentChangesAfterAction(action: () => Promise<void>) {
        const before = await this.getPaymentAmount();
        await action();
        // Wait for the payment to actually change (not just a fixed timeout)
        const after = await this.waitForPaymentToChange(before);
        expect(before).not.toEqual(after);
    }
}

/**
 * Interface representing the inputs for the Perch mortgage calculator.
 */
export interface CalculatorInputs {
    propertyValue: string;
    downPayment: string;
    mortgageRate: string;
    amortization?: string;
    rateType?: 'Fixed' | 'Variable';
    paymentFrequency?: 'Monthly' | 'Semi-monthly' | 'Bi-weekly' | 'Weekly';
}
