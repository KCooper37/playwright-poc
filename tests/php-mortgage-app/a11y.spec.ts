import { test, expect } from './fixtures/base';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Scans', () => {
    test('Calculator page should not have any automatically detectable accessibility issues', async ({ page, calculatorPage }) => {
        await calculatorPage.goto();
        
        const accessibilityScanResults = await new AxeBuilder({ page })
            .disableRules(['frame-title', 'region'])
            .analyze();
        
        expect(accessibilityScanResults.violations).toEqual([]);
    });
});
