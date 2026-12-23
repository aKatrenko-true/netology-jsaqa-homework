Cypress.Commands.add('adminLogin', (credentials, selectors) => {
  cy.visit('/admin');
  cy.get(selectors.admin.email).should('be.visible').clear().type(credentials.email);
  cy.get(selectors.admin.password).should('be.visible').clear().type(credentials.password, { log: false });
  cy.get(selectors.admin.submit).click();
});

Cypress.Commands.add('openFirstAvailableSeance', (selectors, expectedHallName) => {
  cy.visit('/client/index.php');
  cy.get(selectors.home.movieCard).should('have.length.greaterThan', 0);
  cy.get(selectors.home.movieCard).then(($movies) => {
    const matchingMovie = [...$movies].find((movie) => {
      const hall = movie.querySelector(selectors.home.hallTitle);
      const seance = movie.querySelector(selectors.home.seance);
      return hall && hall.textContent.trim() === expectedHallName && seance;
    });
    expect(matchingMovie, `сеанс в зале «${expectedHallName}»`).to.exist;
    cy.wrap(matchingMovie).find(selectors.home.seance).first().click();
  });
});
