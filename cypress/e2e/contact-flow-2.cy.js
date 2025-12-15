describe("Contact flow", () => {
  it("allows a user to send a contact message", () => {
    cy.visit("http://localhost:3000");

    cy.get('input[name="email"]').type("test@mail.com");
    cy.get('input[name="lastname"]').type("Dupont");
    cy.get('input[name="firstname"]').type("Jean");
   cy.get('[data-cy="select-type"]').within(() => {
  cy.get('[data-testid="collapse-button-testid"]').click();
  cy.contains("Personel").click();
});
    cy.contains("Envoyer").click();

    cy.contains("En cours").should("be.visible");
    cy.contains("Message envoyé !").should("be.visible");
  });
});
