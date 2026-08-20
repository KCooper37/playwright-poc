import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html'], ['allure-playwright']],
  use: {
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'docker compose up -d',
    url: process.env.BASE_URL || 'http://localhost:8080',
    reuseExistingServer: true,
    timeout: 120 * 1000,
  },
  projects: [
    { 
      name: 'php-mortgage-app-chromium',
      testDir: './tests/php-mortgage-app',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: process.env.PHP_MORTGAGE_APP_URL || 'http://localhost:8080'
      } 
    },
    { 
      name: 'php-mortgage-app-firefox',
      testDir: './tests/php-mortgage-app',
      use: { 
        ...devices['Desktop Firefox'],
        baseURL: process.env.PHP_MORTGAGE_APP_URL || 'http://localhost:8080'
      } 
    },
    { 
      name: 'php-mortgage-app-webkit',
      testDir: './tests/php-mortgage-app',
      use: { 
        ...devices['Desktop Safari'],
        baseURL: process.env.PHP_MORTGAGE_APP_URL || 'http://localhost:8080'
      } 
    },
    { 
      name: 'react-kanban-app-chromium',
      testDir: './tests/react-kanban-app',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: process.env.REACT_KANBAN_APP_URL || 'http://localhost:3000'
      } 
    },
    { 
      name: 'react-kanban-app-firefox',
      testDir: './tests/react-kanban-app',
      use: { 
        ...devices['Desktop Firefox'],
        baseURL: process.env.REACT_KANBAN_APP_URL || 'http://localhost:3000'
      } 
    },
    { 
      name: 'react-kanban-app-webkit',
      testDir: './tests/react-kanban-app',
      use: { 
        ...devices['Desktop Safari'],
        baseURL: process.env.REACT_KANBAN_APP_URL || 'http://localhost:3000'
      } 
    },
  ],
});
