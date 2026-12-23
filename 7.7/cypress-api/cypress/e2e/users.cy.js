describe('Users API', () => {
  const uniqueUser = (prefix) => ({
    firstName: `${prefix}_${Date.now()}`,
    surName: 'CypressTest'
  });

  it('создаёт пользователя', () => {
    cy.createApiUser(uniqueUser('create')).then((createdUser) => {
      expect(createdUser.firstName).to.match(/^create_/);
      expect(createdUser.surName).to.equal('CypressTest');
      cy.deleteApiUser(createdUser.id).its('status').should('be.oneOf', [200, 204]);
    });
  });

  it('изменяет пользователя', () => {
    cy.createApiUser(uniqueUser('before')).then((createdUser) => {
      const updated = {
        firstName: 'CypressEdited',
        surName: 'EditedSurname'
      };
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

  it('удаляет пользователя', () => {
    cy.createApiUser(uniqueUser('delete')).then((createdUser) => {
      cy.deleteApiUser(createdUser.id).its('status').should('be.oneOf', [200, 204]);
      cy.request({
        method: 'GET',
        url: `/users/${createdUser.id}`,
        failOnStatusCode: false
      }).its('status').should('be.oneOf', [400, 404]);
    });
  });
});
