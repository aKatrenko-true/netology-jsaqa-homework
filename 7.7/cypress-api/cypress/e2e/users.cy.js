describe('Users API', () => {
  let createdUserIds = [];

  const uniqueUser = (firstName, surName) => ({
    firstName: `${firstName}_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    surName
  });

  beforeEach(() => {
    createdUserIds = [];
  });

  // Удаляем все записи, созданные тестом, даже если проверка завершилась ошибкой.
  afterEach(() => {
    createdUserIds.forEach((id) => {
      cy.deleteApiUser(id);
    });
  });

  it('создаёт пользователя', () => {
    cy.fixture('users').then((users) => {
      cy.createApiUser(uniqueUser(users.create.firstName, users.create.surName))
        .then((createdUser) => {
          createdUserIds.push(createdUser.id);
          expect(createdUser.firstName).to.match(/^Cypress_/);
          expect(createdUser.surName).to.equal(users.create.surName);
        });
    });
  });

  it('изменяет пользователя', () => {
    cy.fixture('users').then((users) => {
      cy.createApiUser(uniqueUser('BeforeEdit', 'CypressTest')).then((createdUser) => {
        createdUserIds.push(createdUser.id);
        const updated = users.update;

        cy.request({
          method: 'PUT',
          url: `/users/${createdUser.id}`,
          qs: updated
        }).then((response) => {
          expect(response.status).to.be.oneOf([200, 202]);
          expect(response.body.firstName).to.equal(updated.firstName);
          expect(response.body.surName).to.equal(updated.surName);
        });
      });
    });
  });

  it('удаляет пользователя', () => {
    cy.createApiUser(uniqueUser('Delete', 'CypressTest')).then((createdUser) => {
      createdUserIds.push(createdUser.id);
      cy.deleteApiUser(createdUser.id).its('status').should('be.oneOf', [200, 204]);

      cy.request({
        method: 'GET',
        url: `/users/${createdUser.id}`,
        failOnStatusCode: false
      }).its('status').should('be.oneOf', [400, 404]);
    });
  });
});
