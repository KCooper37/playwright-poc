import { Page, Locator, expect, test } from '@playwright/test';

export interface DealData {
    propertyValue: number;
    downPayment: number;
    interestRate: number;
    amortizationYears: number;
}

export class CalculatorPage {
    readonly page: Page;
    readonly propValueInput: Locator;
    readonly downPaymentInput: Locator;
    readonly intRateInput: Locator;
    readonly amortInput: Locator;
    readonly calculateBtn: Locator;
    readonly resetBtn: Locator;
    readonly resultContainer: Locator;
    readonly downloadPdfBtn: Locator;
    readonly downPaymentBadge: Locator;
    readonly presetStarterBtn: Locator;
    readonly presetLuxuryBtn: Locator;
    readonly presetRapidBtn: Locator;

    get propertyValueInput(): Locator { return this.propValueInput; }
    get interestRateInput(): Locator { return this.intRateInput; }
    get amortizationInput(): Locator { return this.amortInput; }

    constructor(page: Page) {
        this.page = page;
        this.propValueInput = page.getByTestId('input-property-value');
        this.downPaymentInput = page.getByTestId('input-down-payment');
        this.intRateInput = page.getByTestId('input-interest-rate');
        this.amortInput = page.getByTestId('input-amortization');
        this.calculateBtn = page.getByTestId('btn-calculate');
        this.resetBtn = page.getByTestId('btn-reset');
        this.resultContainer = page.getByTestId('result-container');
        this.downloadPdfBtn = page.getByTestId('btn-download-pdf');
        this.downPaymentBadge = page.getByTestId('badge-down-payment-percent');
        this.presetStarterBtn = page.getByTestId('preset-starter');
        this.presetLuxuryBtn = page.getByTestId('preset-luxury');
        this.presetRapidBtn = page.getByTestId('preset-rapid');
    }

    async goto() {
        await this.page.goto('/');
    }

    async fillForm(dealOrPropValue: DealData | number, downPayment?: number, intRate?: number, amort?: number) {
        if (typeof dealOrPropValue === 'object') {
            await this.propValueInput.fill(dealOrPropValue.propertyValue.toString());
            await this.downPaymentInput.fill(dealOrPropValue.downPayment.toString());
            await this.intRateInput.fill(dealOrPropValue.interestRate.toString());
            await this.amortInput.fill(dealOrPropValue.amortizationYears.toString());
        } else {
            await this.propValueInput.fill(dealOrPropValue.toString());
            await this.downPaymentInput.fill((downPayment ?? 0).toString());
            await this.intRateInput.fill((intRate ?? 0).toString());
            await this.amortInput.fill((amort ?? 0).toString());
        }
        await this.calculateBtn.click();
    }

    async calculateDeal(deal: DealData) {
        await this.fillForm(deal);
        // Wait for calculation to finish by expecting the result container to have the 'show' class
        await expect(this.resultContainer).toHaveClass(/show/, { timeout: 10000 });
    }

    async verifyMonthlyPayment(expectedAmount: string) {
        await test.step(`Verify expected monthly payment is ${expectedAmount}`, async () => {
            await expect(this.resultContainer).toContainText(expectedAmount, { timeout: 10000 });
        });
    }

    async saveDeal(name: string, email: string): Promise<number> {
        return await test.step('Save deal with customer details', async () => {
            await this.page.getByTestId('input-customer-name').fill(name);
            await this.page.getByTestId('input-customer-email').fill(email);
            await this.page.getByTestId('btn-save-deal').click();
            
            // Verify success message and PDF link appear
            await expect(this.resultContainer).toContainText('Deal Saved Successfully!');
            await expect(this.downloadPdfBtn).toBeVisible({ timeout: 5000 });

            await expect(this.resultContainer).toHaveAttribute('data-deal-id', /.+/, { timeout: 5000 });
            const dealIdStr = await this.resultContainer.getAttribute('data-deal-id');
            if (!dealIdStr) {
                throw new Error('Deal ID not found on result container. Was the deal successfully saved?');
            }
            return parseInt(dealIdStr, 10);
        });
    }

    async verifyValidationError(expectedMessage: string) {
        await expect(this.resultContainer).toHaveClass(/error/, { timeout: 10000 });
        await expect(this.resultContainer).toContainText(expectedMessage, { timeout: 10000 });
    }
}
