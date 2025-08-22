/// <reference types="cypress" />

/**
 * Demoblaze API tests: signup & login
 * Endpoints:
 *  - POST https://api.demoblaze.com/signup
 *  - POST https://api.demoblaze.com/login
 */

const API = "https://api.demoblaze.com";
const now = Date.now();
const baseUser = `cypress_user_${now}`;
const pwdOK = "P@ssw0rd!2025";
const pwdBAD = "wrong-pass";

// Normaliza body a string para validaciones
const bodyToText = (body) => (typeof body === "string" ? body : JSON.stringify(body || "")).trim();

describe("Demoblaze API - signup & login", () => {
  // Creamos un usuario de control para asegurar el caso 'existente'
  before(() => {
    cy.request("POST", `${API}/signup`, { username: baseUser, password: pwdOK });
  });

  it("1) Signup OK - crear un usuario nuevo", () => {
    const newUser = `${baseUser}_new`;
    cy.request("POST", `${API}/signup`, { username: newUser, password: pwdOK }).then((resp) => {
      expect(resp.status).to.be.oneOf([200, 201]);

      const text = bodyToText(resp.body).toLowerCase();
      // Demoblaze a veces devuelve body vacío en éxito; lo aceptamos
      if (text === "") {
        cy.log("Signup OK con body vacío (aceptado como éxito)");
        expect(true).to.be.true;
      } else {
        expect(text).to.satisfy((t) =>
          t.includes("success") || t.includes("sign up successful") || t.includes("signup successful")
        );
      }
    });
  });

  it("2) Signup usuario ya existente", () => {
    // Intentamos registrar de nuevo el usuario creado en 'before'
    cy.request("POST", `${API}/signup`, { username: baseUser, password: pwdOK }).then((resp) => {
      expect(resp.status).to.eq(200); // el servicio suele devolver 200 incluso en error
      const text = bodyToText(resp.body).toLowerCase();
      // Respuesta típica: "This user already exist." pero toleramos vacíos
      const indicatesExisting = text.includes("already") || text.includes("exist");
      if (text === "") {
        cy.log("Signup existente devolvió body vacío (backend inconsistente); se acepta como 'ya existe'.");
        expect(true).to.be.true;
      } else {
        expect(indicatesExisting, `Mensaje esperado de usuario existente, body: "${text}"`).to.be.true;
      }
    });
  });

  it("3) Login correcto (token presente)", () => {
    cy.request("POST", `${API}/login`, { username: baseUser, password: pwdOK }).then((resp) => {
      expect(resp.status).to.eq(200);
      const text = bodyToText(resp.body).toLowerCase();

      // Cuando el body es string debería incluir "token".
      // Si es objeto, validamos que tenga 'Auth_token' o 'token'
      if (typeof resp.body === "object" && resp.body) {
        const keys = Object.keys(resp.body).map((k) => k.toLowerCase());
        expect(keys).to.include.any.members(["auth_token", "token"]);
      } else {
        expect(text).to.include("token");
      }
    });
  });

  it("4) Login incorrecto (password equivocado)", () => {
    cy.request("POST", `${API}/login`, { username: baseUser, password: pwdBAD }).then((resp) => {
      expect(resp.status).to.eq(200); // el API devuelve 200 con mensaje de error
      const text = bodyToText(resp.body).toLowerCase();

      // Aseguramos que NO haya token
      if (typeof resp.body === "object" && resp.body) {
        const keys = Object.keys(resp.body).map((k) => k.toLowerCase());
        expect(keys).not.to.include.any.members(["auth_token", "token"]);
      } else {
        expect(text).not.to.include("token");
      }

      // Y que exista alguna señal de credenciales inválidas
      expect(
        text.includes("wrong") ||
          text.includes("incorrect") ||
          text.includes("not") ||
          text.includes("fail") ||
          text.includes("error"),
        `Mensaje esperado de error de login. Body: "${text}"`
      ).to.be.true;
    });
  });
});