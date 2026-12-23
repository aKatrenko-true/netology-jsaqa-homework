describe('Главная страница кинотеатра', () => {
  beforeEach(() => {
    cy.fixture('selectors').as('selectors');
  });

  it('отображает заголовок, навигацию по дням и список фильмов', function () {
    cy.visit('/client/index.php');
    cy.get(this.selectors.home.header).should('be.visible').and('contain.text', 'Идём');
    cy.get(this.selectors.home.navigationDay).should('have.length', 7);
    cy.get(this.selectors.home.movieCard).should('have.length.greaterThan', 0);
    cy.get(this.selectors.home.movieTitle).first().should('be.visible').and('not.be.empty');
  });
});
