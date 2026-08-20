import { test, expect } from './fixtures/base';

test.describe.skip('Visual Regression Layout Tests', () => {
  test('should match visual layout baseline screenshot of empty Kanban board', async ({ kanbanPage, page }) => {
    // Wait for the board to render completely
    await expect(page.getByText('Kanban Board')).toBeVisible();
    await expect(kanbanPage.getColumn('To Do')).toBeVisible();

    await test.step('Assert pixel-by-pixel match against baseline image', async () => {
        await expect(page).toHaveScreenshot('kanban-board-empty-baseline.png', {
            maxDiffPixelRatio: 0.05
        });
    });
  });

  test('should match visual baseline with a task added', async ({ kanbanPage, page }) => {
    // Add a task
    await kanbanPage.addTask('Visual Test Task', 'Dave');

    // Ensure modal is gone and task is visible
    await expect(page.getByText('Visual Test Task')).toBeVisible();

    await expect(page).toHaveScreenshot('kanban-board-with-task-baseline.png', { maxDiffPixelRatio: 0.05 });
  });
});

