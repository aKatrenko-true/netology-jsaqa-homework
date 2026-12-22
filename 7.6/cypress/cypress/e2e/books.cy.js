describe('Books application', () => {
  beforeEach(() => {
    cy.openBooksApp();
  });

  it('displays the application page', () => {
    cy.get('body').should('be.visible').and(($body) => {
      expect($body.text().trim()).not.to.equal('');
    });
  });

  it('shows the login form', () => {
    cy.get('input[type="password"]').should('be.visible');
    cy.get('input[type="email"], input[name="email"], input[placeholder*="Почт"], input[placeholder*="Email"]')
      .first().should('be.visible');
  });

  // Для тестов избранного используйте учётную запись, созданную в приложении.
  // Данные задаются локально через CYPRESS_USER_EMAIL / CYPRESS_USER_PASSWORD.
  it('adds a book to favorites', () => {
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');
    const title = Cypress.env('BOOK_TITLE');

    expect(email, 'CYPRESS_USER_EMAIL').to.be.a('string').and.not.be.empty;
    expect(password, 'CYPRESS_USER_PASSWORD').to.be.a('string').and.not.be.empty;
    expect(title, 'CYPRESS_BOOK_TITLE').to.be.a('string').and.not.be.empty;

    cy.loginWithUi(email, password);
    cy.findBookCard(title).should('be.visible');
    cy.addBookToFavorites(title);
    cy.openFavorites();
    cy.contains(title).should('be.visible');
  });

  it('keeps the book in favorites after reloading the page', () => {
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');
    const title = Cypress.env('BOOK_TITLE');

    expect(email, 'CYPRESS_USER_EMAIL').to.be.a('string').and.not.be.empty;
    expect(password, 'CYPRESS_USER_PASSWORD').to.be.a('string').and.not.be.empty;
    expect(title, 'CYPRESS_BOOK_TITLE').to.be.a('string').and.not.be.empty;

    cy.loginWithUi(email, password);
    cy.addBookToFavorites(title);
    cy.openFavorites();
    cy.reload();
    cy.contains(title).should('be.visible');
  });

  it('removes a book from favorites', () => {
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');
    const title = Cypress.env('BOOK_TITLE');

    expect(email, 'CYPRESS_USER_EMAIL').to.be.a('string').and.not.be.empty;
    expect(password, 'CYPRESS_USER_PASSWORD').to.be.a('string').and.not.be.empty;
    expect(title, 'CYPRESS_BOOK_TITLE').to.be.a('string').and.not.be.empty;

    cy.loginWithUi(email, password);
    cy.openFavorites();
    cy.contains(title).should('be.visible').parents('article, li, .book').first()
      .within(() => cy.contains('button, a', /удалить|remove|избранн|favorite/i).click());
    cy.contains(title).should('not.exist');
  });
});