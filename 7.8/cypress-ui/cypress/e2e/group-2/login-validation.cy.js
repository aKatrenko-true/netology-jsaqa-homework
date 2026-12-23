describe('Проверка формы входа', () => {
  it('содержит обязательные поля логина и пароля', () => {
    cy.visit('/admin');
    cy.get('input[name="email"]').should('be.visible').and('have.attr', 'type', 'email');
    cy.get('input[name="password"]').should('be.visible').and('have.attr', 'type', 'password');
    cy.get('.login__button').should('be.visible');
  });
});
