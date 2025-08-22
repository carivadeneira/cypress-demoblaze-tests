// Agrega un producto por nombre desde el home/categorías
Cypress.Commands.add("addProductToCart", (productName) => {
  cy.contains(".card-title a", productName).click();
  cy.contains("a", "Add to cart").click();

  // Aceptar el alert nativo que muestra Demoblaze
  cy.on("window:alert", (txt) => {
    expect(txt).to.match(/Product added|added/);
  });

  // Volver al home para agregar el siguiente producto
  cy.get("a.navbar-brand").click();
});


// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })