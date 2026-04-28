// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,

  reporter: [['html', { open: 'never' }]],

  use: {
    headless: true,
    viewport: { width: 1280, height: 720 }
  }
});