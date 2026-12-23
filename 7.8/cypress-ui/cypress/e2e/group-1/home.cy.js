describe('Главная страница кинотеатра', () => {
  it('отображает заголовок, навигацию и фильмы', () => {
    cy.fixture('selectors').then((selectors) => {
      cy.visit('/client/index.php');
      cy.get(selectors.home.header).should('be.visible').and('contain.text', 'Идём');
      cy.get(selectors.home.navigationDay).should('have.length', 7);
      cy.get(selectors.home.movieCard).should('have.length.greaterThan', 0);
      cy.get(selectors.home.movieTitle).first().should('be.visible').and('not.be.empty');
    });
  });
});
