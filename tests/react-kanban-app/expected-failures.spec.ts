import { test, expect } from './fixtures/base';

test.describe('Expected Failures', () => {
  // We specify that this test is expected to fail
  test.fail('should fail assertion when expecting incorrect column text', async ({ kanbanPage }) => {
    // This will fail because the default columns are "To Do", "In Progress", "Done"
    // and we are looking for an unexpected non-existent column
    await expect(kanbanPage.getColumn('QA')).toBeVisible({ timeout: 1000 });
  });
});

