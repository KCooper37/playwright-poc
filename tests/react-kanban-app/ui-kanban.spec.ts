import { test, expect } from './fixtures/base';
import { SAMPLE_TASKS } from './fixtures/test-data';

test.describe('Kanban UI Interactions', () => {
  test('should allow adding a new task', async ({ kanbanPage }) => {
    await kanbanPage.addTask('My New Automation Task', 'Alice', 'High');

    // Verify it appears in the "To Do" column
    const todoColumn = kanbanPage.getColumn('To Do');
    await expect(todoColumn.getByText('My New Automation Task')).toBeVisible();
    await expect(todoColumn.getByText('🧑💻 Alice')).toBeVisible();
    await expect(todoColumn.getByText('High')).toBeVisible();
  });

  test('should allow editing a task title', async ({ kanbanPage, page }) => {
    // Add a task first
    await kanbanPage.addTask('Editable Task', 'Bob');

    // Edit the task
    await kanbanPage.editTaskTitle('Editable Task', 'Updated Task Title');

    // Verify updated title
    await expect(page.getByText('Updated Task Title')).toBeVisible();
    await expect(page.getByText('Editable Task')).toBeHidden();
  });

  test('should drag and drop a task to a different column', async ({ kanbanPage }) => {
    // Add a task
    await kanbanPage.addTask('Drag Me', 'Charlie');

    // Perform drag and drop from "To Do" to "In Progress"
    await kanbanPage.moveTask('Drag Me', 'In Progress');

    // Verify it moved
    const inProgressColumn = kanbanPage.getColumn('In Progress');
    await expect(inProgressColumn.getByText('Drag Me')).toBeVisible();
    
    const todoColumn = kanbanPage.getColumn('To Do');
    await expect(todoColumn.getByText('Drag Me')).toBeHidden();
  });

  test('should seed data into store and verify it renders correctly', async ({ kanbanPage, seeder }) => {
    // Seed tasks via the utility
    await seeder.seedTasks(SAMPLE_TASKS);

    // Verify seeded tasks appear on the board
    const todoColumn = kanbanPage.getColumn('To Do');
    await expect(todoColumn.getByText('Complete documentation')).toBeVisible();

    const inProgressColumn = kanbanPage.getColumn('In Progress');
    await expect(inProgressColumn.getByText('Fix UI bugs')).toBeVisible();

    const doneColumn = kanbanPage.getColumn('Done');
    await expect(doneColumn.getByText('Review pull requests')).toBeVisible();
  });
});
