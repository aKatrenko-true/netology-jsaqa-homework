describe('Авторизация администратора', () => {
  beforeEach(() => {
    cy.fixture('selectors').as('selectors');
    cy.fixture('credentials').as('credentials');
  });

  it('успешно авторизуется с корректными данными (happy path)', function () {
    cy.adminLogin(this.credentials.happy, this.selectors);
    cy.get(this.selectors.admin.dashboard).should('be.visible');
    cy.get(this.selectors.admin.hallList).should('exist');
  });

  it('не авторизуется с некорректным паролем (sad path)', function () {
    cy.adminLogin(this.credentials.sad, this.selectors);
    cy.contains(this.selectors.admin.errorText).should('be.visible');
  });
});
