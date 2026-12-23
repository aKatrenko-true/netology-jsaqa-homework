Cypress.Commands.add('openBooksApp', () => {
  cy.visit('/');
});

Cypress.Commands.add('login', () => {
  cy.contains('button', 'Log in').click();
  cy.get('#mail').should('be.visible').type('test@test.com');
  cy.get('#pass').should('be.visible').type('test');
  cy.get('.modal').contains('button', 'Submit').click();
  cy.contains('Log out').should('be.visible');
});

Cypress.Commands.add('createBook', (title) => {
  cy.contains('button', 'Add new').click();
  cy.get('input[name="title"]').should('be.visible').type(title);
  cy.get('input[name="description"]').type('Description for Cypress test');
  cy.get('input[name="authors"]').type('Cypress QA');
  cy.get('input[name="fileCover"]').selectFile('cypress/fixtures/book-cover.svg');
  cy.get('input[name="fileBook"]').selectFile('cypress/fixtures/book.txt');
  cy.get('.modal').contains('button', 'Submit').click();
  cy.contains(title).should('be.visible');
});

Cypress.Commands.add('addBookToFavorites', (title) => {
  cy.contains('.card', title).contains('button', 'Add to favorite').click();
  cy.contains('.card', title).contains('button', 'Delete from favorite').should('be.visible');
});

Cypress.Commands.add('openFavorites', () => {
  cy.get('a[href="/favorites"]').contains('Favorites').click();
});

Cypress.Commands.add('removeBookFromFavorites', (title) => {
  cy.contains('.card', title).contains('button', 'Delete from favorite').click();
});
