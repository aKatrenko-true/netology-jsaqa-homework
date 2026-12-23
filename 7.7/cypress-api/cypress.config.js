const { defineConfig } = require('cypress');

module.exports = defineConfig({
  projectId: 'ydhvcb',
  e2e: {
    baseUrl: 'http://localhost:8080',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000
  }
});
