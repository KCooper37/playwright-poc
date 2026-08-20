import { test, expect } from './fixtures/base';
import pdfParse from 'pdf-parse';
import fs from 'fs';

test.describe('PDF Export & Document Validation Tests', () => {
    test('should download PDF summary and validate text content matching mortgage deal details', async ({ page, calculatorPage }) => {
        let filePath = '';

        await test.step('Perform mortgage calculation in UI', async () => {
            await calculatorPage.goto();
            await calculatorPage.calculateDeal({
                propertyValue: 500000,
                downPayment: 100000,
                interestRate: 5,
                amortizationYears: 25
            });
            await calculatorPage.verifyMonthlyPayment('$2,338.36');
        });

        await test.step('Save deal to enable PDF download', async () => {
            await calculatorPage.saveDeal('John PDF', 'john@pdf.com');
        });

        await test.step('Trigger and save PDF download', async () => {
            const downloadPromise = page.waitForEvent('download');
            await calculatorPage.downloadPdfBtn.click();
            const download = await downloadPromise;

            expect(download.suggestedFilename()).toMatch(/^mortgage-deal-\d+\.pdf$/);
            filePath = await download.path();
        });

        await test.step('Extract and assert PDF document text', async () => {
            const pdfBuffer = fs.readFileSync(filePath);
            const pdfData = await pdfParse(new Uint8Array(pdfBuffer));

            expect(pdfData.text).toContain('Mortgage Deal Summary');
            expect(pdfData.text).toContain('Property Value: $500,000.00');
            expect(pdfData.text).toContain('Down Payment: $100,000.00');
            expect(pdfData.text).toContain('Interest Rate: 5.00%');
            expect(pdfData.text).toContain('Calculated Monthly Payment: $2,338.36');
        });
    });
});
