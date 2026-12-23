Cypress.Commands.add('adminLogin', (credentials, selectors) => {
  cy.visit('/admin');
  cy.get(selectors.admin.email).should('be.visible').clear().type(credentials.email);
  cy.get(selectors.admin.password).should('be.visible').clear().type(credentials.password, { log: false });
  cy.get(selectors.admin.submit).click();
});

Cypress.Commands.add('openFirstAvailableSeance', (selectors, hallNames) => {
  cy.visit('/client/index.php');
  return cy.get(selectors.home.movieCard).should('have.length.greaterThan', 0).then(($movies) => {
    let selectedHall = null;
    let selectedMovie = null;

    for (const hallName of hallNames) {
      for (const movie of [...$movies]) {
        const hall = [...movie.querySelectorAll(selectors.home.hallTitle)]
          .find((element) => element.textContent.trim() === hallName);
        const seance = hall && [...hall.parentElement.querySelectorAll(selectors.home.seance)]
          .find((element) => !element.classList.contains('acceptin-button-disabled'));
        if (hall && seance) {
          selectedHall = hallName;
          selectedMovie = movie;
          break;
        }
      }
      if (selectedHall) break;
    }

    expect(selectedHall, 'зал из админки с доступным сеансом').to.exist;
    return cy.wrap(selectedMovie)
      .find(selectors.home.hallTitle)
      .filter((_, element) => element.textContent.trim() === selectedHall)
      .parent()
      .find(selectors.home.seance)
      .first()
      .click()
      .then(() => selectedHall);
  });
});
