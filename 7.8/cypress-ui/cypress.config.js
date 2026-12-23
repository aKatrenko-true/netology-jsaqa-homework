const { defineConfig } = require('cypress');

module.exports = defineConfig({
  projectId: 'ayn7rr',
  e2e: {
    baseUrl: 'http://qamid.tmweb.ru',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000
  }
});
