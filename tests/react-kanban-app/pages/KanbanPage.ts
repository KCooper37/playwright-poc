import { Page, Locator } from '@playwright/test';

export class KanbanPage {
    readonly page: Page;
    readonly openAddTaskBtn: Locator;
    readonly titleInput: Locator;
    readonly assigneeInput: Locator;
    readonly prioritySelect: Locator;
    readonly submitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.openAddTaskBtn = page.getByTestId('open-add-task-btn');
        this.titleInput = page.getByTestId('task-title-input');
        this.assigneeInput = page.getByTestId('task-assignee-input');
        this.prioritySelect = page.getByTestId('task-priority-select');
        this.submitBtn = page.getByTestId('submit-task-btn');
    }

    async goto() {
        await this.page.goto('/');
    }

    async addTask(title: string, assignee: string, priority: string = 'Low') {
        await this.openAddTaskBtn.click();
        await this.titleInput.fill(title);
        await this.assigneeInput.fill(assignee);
        await this.prioritySelect.selectOption(priority);
        await this.submitBtn.click();
    }

    getColumn(columnName: string) {
        return this.page.getByTestId(`kanban-column-${columnName}`);
    }

    getTask(title: string) {
        return this.page.getByText(title).locator('..').locator('..');
    }

    async editTaskTitle(oldTitle: string, newTitle: string) {
        await this.page.getByText(oldTitle).click();
        const editInput = this.page.locator('.task-title-input');
        await editInput.fill(newTitle);
        await editInput.press('Enter');
    }

    async moveTask(title: string, toColumnName: string) {
        const taskCard = this.getTask(title);
        const targetColumn = this.getColumn(toColumnName);
        await taskCard.dragTo(targetColumn);
    }
}
