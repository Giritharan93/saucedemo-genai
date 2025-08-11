// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    video: 'on',
  },
  reporter: [['list'], ['html', { outputFolder: 'results/report' }]],
  outputDir: 'results/videos', // where Playwright stores videos/screenshots
});
