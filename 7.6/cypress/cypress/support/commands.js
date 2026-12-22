// Повторяющиеся действия вынесены в кастомные команды Cypress.

Cypress.Commands.add('openBooksApp', () => {
  cy.visit('/');
});

Cypress.Commands.add('loginWithUi', (email, password) => {
  cy.get('input[type="email"], input[name="email"], input[placeholder*="Email"], input[placeholder*="Почт"]')
    .first().should('be.visible').clear().type(email);
  cy.get('input[type="password"]').first().should('be.visible').clear().type(password);
  cy.contains('button, input[type="submit"]', /войти|логин|sign in|log in/i)
    .click();
});

Cypress.Commands.add('findBookCard', (bookTitle) => {
  return cy.contains('article, li, .book, [data-testid*="book"], div', bookTitle)
    .filter(':visible').first();
});

Cypress.Commands.add('addBookToFavorites', (bookTitle) => {
  cy.findBookCard(bookTitle).within(() => {
    cy.contains('button, a', /избранн|favorite|добавить|add/i).click();
  });
});

Cypress.Commands.add('openFavorites', () => {
  cy.contains('a, button', /избранн|favorite|избранное/i).click();
});