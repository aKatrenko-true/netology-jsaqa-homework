describe('Расписание кинотеатра', () => {
  it('показывает доступные сеансы у карточек фильмов', () => {
    cy.fixture('selectors').then((selectors) => {
      cy.visit('/client/index.php');
      cy.get(selectors.home.movieCard).should('have.length.greaterThan', 0).each(($movie) => {
        cy.wrap($movie).find(selectors.home.movieTitle).should('be.visible');
      });
      cy.get(selectors.home.navigationDay).should('have.length', 7);
    });
  });
});
