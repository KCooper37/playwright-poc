import { Page } from '@playwright/test';

export class KanbanSeeder {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async seedTasks(tasks: any[]) {
        // Ensure store is ready and evaluate tasks directly into Zustand
        await this.page.evaluate((initialTasks) => {
            const store = (window as any).useKanbanStore;
            if (store) {
                store.setState({ tasks: initialTasks });
            } else {
                throw new Error("useKanbanStore is not exposed on window!");
            }
        }, tasks);
    }

    async clearTasks() {
        await this.seedTasks([]);
    }
}
