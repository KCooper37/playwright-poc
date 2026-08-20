import { test as base } from '@playwright/test';
import { KanbanPage } from '../pages/KanbanPage';
import { KanbanSeeder } from '../utils/KanbanSeeder';

type KanbanFixtures = {
    kanbanPage: KanbanPage;
    seeder: KanbanSeeder;
};

export const test = base.extend<KanbanFixtures>({
    kanbanPage: async ({ page }, use) => {
        const kanbanPage = new KanbanPage(page);
        await kanbanPage.goto();
        await use(kanbanPage);
    },
    seeder: async ({ page }, use) => {
        const seeder = new KanbanSeeder(page);
        await use(seeder);
    }
});

export { expect } from '@playwright/test';
