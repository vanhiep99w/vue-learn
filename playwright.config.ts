import { defineConfig } from '@playwright/test';

const externalUrl = process.env.PLAYWRIGHT_BASE_URL;
const devUrl = 'http://127.0.0.1:3219';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { baseURL: externalUrl ?? devUrl, browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: externalUrl ? undefined : {
    command: 'npm run dev -- --hostname 127.0.0.1 --port 3219',
    url: `${devUrl}/docs`,
    timeout: 60_000,
  },
});
