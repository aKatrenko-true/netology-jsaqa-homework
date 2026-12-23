describe('Users API', () => {
  const uniqueUser = (firstName, surName) => ({
    firstName: `${firstName}_${Date.now()}`,
    surName
  });

  it('создаёт пользователя', () => {
    cy.fixture('users').then((users) => {
      cy.createApiUser(uniqueUser(users.create.firstName, users.create.surName)).then((createdUser) => {
        expect(createdUser.firstName).to.match(/^Cypress_/);
        expect(createdUser.surName).to.equal(users.create.surName);
        cy.deleteApiUser(createdUser.id).its('status').should('be.oneOf', [200, 204]);
      });
    });
  });

  it('изменяет пользователя', () => {
    cy.fixture('users').then((users) => {
      cy.createApiUser(uniqueUser('BeforeEdit', 'CypressTest')).then((createdUser) => {
        const updated = users.update;
        cy.request({
          method: 'PUT',
          url: `/users/${createdUser.id}`,
          qs: updated
        }).then((response) => {
          expect(response.status).to.be.oneOf([200, 202]);
          expect(response.body.firstName).to.equal(updated.firstName);
          expect(response.body.surName).to.equal(updated.surName);
        }).then(() => cy.deleteApiUser(createdUser.id));
      });
    });
  });

  it('удаляет пользователя', () => {
    cy.createApiUser(uniqueUser('Delete', 'CypressTest')).then((createdUser) => {
      cy.deleteApiUser(createdUser.id).its('status').should('be.oneOf', [200, 204]);
      cy.request({
        method: 'GET',
        url: `/users/${createdUser.id}`,
        failOnStatusCode: false
      }).its('status').should('be.oneOf', [400, 404]);
    });
  });
});
