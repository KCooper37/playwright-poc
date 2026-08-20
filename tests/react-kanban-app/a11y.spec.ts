import { test, expect } from './fixtures/base';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Scans', () => {
  test('Kanban board should not have any automatically detectable accessibility issues', async ({ kanbanPage, page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('Add Task modal should be accessible', async ({ kanbanPage, page }) => {
    // Open modal
    await kanbanPage.openAddTaskBtn.click();
    
    // Wait for modal to be visible
    await expect(kanbanPage.titleInput).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

