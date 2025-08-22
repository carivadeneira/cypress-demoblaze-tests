/// <reference types="cypress" />

//agrega un producto desde el home
const addProductToCart = (productName) => {
  cy.contains(".card-title a", productName).click();
  cy.contains("a", "Add to cart").should("be.visible").click();

  // Demoblaze lanza un alert al agregar al carrito
  cy.on("window:alert", (txt) => {
    expect(txt).to.match(/added/i);
  });

  // Volver al home para el siguiente producto
  cy.get("a.navbar-brand").click();
};

describe("Compra E2E en Demoblaze", () => {
  beforeEach(() => {
    cy.visit("/");

    // Cerrar modal 
    cy.get("body").then(($b) => {
      const $modal = $b.find("#exampleModal");
      if ($modal.length && Cypress.$($modal).is(":visible")) {
        cy.get("#exampleModal .btn-secondary").click({ force: true });
      }
    });
  });

  it("Agrega 2 productos, revisa carrito y finaliza la compra", () => {
    cy.fixture("purchase").then((data) => {
      // 1) Agregar productos
      data.items.forEach(addProductToCart);

      // 2) Ver carrito
      cy.contains("a", "Cart").click();

      // Esperar a que el backend cargue el carrito y validar cantidad mínima de filas
      cy.get("#tbodyid tr", { timeout: 10000 })
        .should("have.length.at.least", data.items.length);

      // Validar ítems
      data.items.forEach((p) => {
        cy.contains("#tbodyid tr", new RegExp(p, "i")).should("be.visible");
      });

      // Place Order y completar formulario
      cy.contains("button", "Place Order").should("be.enabled").click();
      cy.get("#name").clear().type(data.name);
      cy.get("#country").clear().type(data.country);
      cy.get("#city").clear().type(data.city);
      cy.get("#card").clear().type(data.card);
      cy.get("#month").clear().type(data.month);
      cy.get("#year").clear().type(data.year);

      // Comprar
      cy.contains("button", "Purchase").click();

      // Validar confirmación 
      cy.get(".sweet-alert").should("be.visible");
      cy.contains(".sweet-alert h2", "Thank you for your purchase!").should("be.visible");
      cy.get(".sweet-alert p").invoke("text").then((txt) => {
        cy.log(`Confirmación: ${txt}`);
        expect(txt).to.include("Id:");
        expect(txt).to.include("Amount:");
      });

      // Cerrar confirmación 
      cy.get(".confirm").should("be.visible").click({ force: true });

      
      cy.get(".sweet-alert", {timeout:10000}).should("not.be.visible");

      
      cy.url().then((u) => {
        if (u.includes("/cart.html")) {
          cy.get("a.navbar-brand").click({ force: true });
        }
      });

      
      cy.location("pathname", { timeout: 10000 }).should((path) => {
        expect(path === "/" || path.endsWith("/index.html")).to.be.true;
      });
    });
  });
});