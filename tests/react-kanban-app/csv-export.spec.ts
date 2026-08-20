import { test, expect } from './fixtures/base';
import { SAMPLE_TASKS } from './fixtures/test-data';

test.describe('CSV Export Tests', () => {
  test('should download CSV of tasks when clicking Export', async ({ kanbanPage, page, seeder }) => {
    // Seed some standard tasks
    await seeder.seedTasks(SAMPLE_TASKS);
    
    // Start waiting for download before clicking
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('export-board-btn').click();
    const download = await downloadPromise;

    // Verify filename
    expect(download.suggestedFilename()).toBe('kanban-board-export.csv');

    // Read stream to verify contents
    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(chunk);
    }
    const content = Buffer.concat(chunks).toString('utf-8');

    expect(content).toContain('ID,Title,Priority,Assignee,Status');
    expect(content).toContain('Complete documentation');
    expect(content).toContain('Alice');
  });
});

