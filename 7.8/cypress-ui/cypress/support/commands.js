Cypress.Commands.add('adminLogin', (credentials, selectors) => {
  cy.visit('/admin');
  cy.get(selectors.admin.email).should('be.visible').clear().type(credentials.email);
  cy.get(selectors.admin.password).should('be.visible').clear().type(credentials.password, { log: false });
  cy.get(selectors.admin.submit).click();
});
