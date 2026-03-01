const auth = require('../fixtures/auth.json');

describe('User CRUD tests', () => {
  let userId;

  it('should create a user', () => {
    cy.createUser(
      auth.create_user.succes.firstName,
      auth.create_user.succes.surName
    ).then((response) => {
      expect(response.status).to.eq(auth.create_user.succes.expecting_status_code);
      expect(response.body.firstName).to.eq(auth.create_user.succes.expecting_firstName);
      expect(response.body.surName).to.eq(auth.create_user.succes.expecting_surName);

      userId = response.body.id;
      cy.log(`Created user with ID: ${userId}`);
    });
  });

  it('should update a user', () => {
    cy.createUser('Temp', 'User').then((createResponse) => {
      const newUserId = createResponse.body.id;
      cy.log(`Created user with ID: ${newUserId} for update test`);

      cy.updateUser(
        newUserId,
        auth.update_user.succes.firstName,
        auth.update_user.succes.surName
      ).then((response) => {
        expect(response.status).to.eq(auth.update_user.succes.expecting_status_code);
        expect(response.body.firstName).to.eq(auth.update_user.succes.expecting_firstName);
        expect(response.body.surName).to.eq(auth.update_user.succes.expecting_surName);
      });
    });
  });

  it('should delete a user', () => {
    cy.getUser(auth.delete_user.succes.id_for_delete).then((response) => {
      if (response.status === 404 || response.status === 400) {
        cy.createUser('Test', 'User').then((createResponse) => {
          const newUserId = createResponse.body.id;
          cy.log(`Created user with ID: ${newUserId} for deletion test`);

          cy.deleteUserAndVerify(
            newUserId,
            auth.delete_user.succes.expecting_status_code,
            auth.delete_user.succes.status_code_after_search_deleted
          );
        });
      } else {
        cy.deleteUserAndVerify(
          auth.delete_user.succes.id_for_delete,
          auth.delete_user.succes.expecting_status_code,
          auth.delete_user.succes.status_code_after_search_deleted
        );
      }
    });
  });
});
