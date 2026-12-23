describe('Books application', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.openBooksApp();
  });

  it('displays the application page', () => {
    cy.contains('Books list').should('be.visible');
    cy.contains('button', 'Log in').should('be.visible');
  });

  it('adds a book to favorites', () => {
    cy.login();
    const title = `Favorite book ${Date.now()}`;
    cy.createBook(title);
    cy.addBookToFavorites(title);
    cy.openFavorites();
    cy.contains(title).should('be.visible');
  });

  it('removes a book from favorites', () => {
    cy.login();
    const title = `Book to remove ${Date.now()}`;
    cy.createBook(title);
    cy.addBookToFavorites(title);
    cy.openFavorites();
    cy.contains(title).should('be.visible');
    cy.removeBookFromFavorites(title);
    cy.contains(title).should('not.exist');
  });

  it('keeps a book in favorites after page reload', () => {
    cy.login();
    const title = `Favorite after reload ${Date.now()}`;
    cy.createBook(title);
    cy.addBookToFavorites(title);
    cy.openFavorites();
    cy.reload();
    cy.contains(title).should('be.visible');
  });
});
