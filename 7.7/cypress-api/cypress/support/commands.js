Cypress.Commands.add('createApiUser', (user) => {
  return cy.request({
    method: 'POST',
    url: '/users',
    body: user,
    headers: { 'Content-Type': 'application/json' }
  }).then((response) => {
    expect(response.status).to.be.oneOf([200, 201]);
    expect(response.body).to.have.property('id');
    return response.body;
  });
});

Cypress.Commands.add('deleteApiUser', (id) => {
  return cy.request({
    method: 'DELETE',
    url: `/users/${id}`,
    failOnStatusCode: false
  });
});
