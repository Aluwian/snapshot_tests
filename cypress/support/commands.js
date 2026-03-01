Cypress.Commands.add('createUser', (firstName, surName) => {
  return cy.request({
    method: 'POST',
    url: 'http://localhost:8080/users',
    body: { firstName, surName },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('updateUser', (id, firstName, surName) => {
  return cy.request({
    method: 'PUT',
    url: `http://localhost:8080/users/${id}`,
    qs: { firstName, surName },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('getUser', (id) => {
  return cy.request({
    method: 'GET',
    url: `http://localhost:8080/users/${id}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('deleteUser', (id) => {
  return cy.request({
    method: 'DELETE',
    url: `http://localhost:8080/users/${id}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('deleteUserAndVerify', (id, expectedDeleteStatus, expectedGetStatus) => {
  return cy.deleteUser(id).then((deleteResponse) => {
    expect(deleteResponse.status).to.eq(expectedDeleteStatus);
    
    return cy.getUser(id).then((getResponse) => {
      expect(getResponse.status).to.eq(expectedGetStatus);
    });
  });
});
