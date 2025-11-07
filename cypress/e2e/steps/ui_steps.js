const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

const apiBaseUrl = Cypress.env("API_BASE_URL") || "http://127.0.0.1:3000";
const frontendBaseUrl = Cypress.env("FRONTEND_BASE_URL") || "http://127.0.0.1:5173";

let adminToken;

function ensureAdminToken() {
  if (adminToken) {
    return cy.wrap(adminToken);
  }

  return cy
    .request({
      method: "POST",
      url: `${apiBaseUrl}/api/login`,
      body: { email: "admin@example.com", password: "password" },
    })
    .then((resp) => {
      adminToken = resp.body.token;
      return adminToken;
    });
}

Given("the backend is seeded", () => {
  return cy
    .request({
      method: "POST",
      url: `${apiBaseUrl}/api/login`,
      body: { email: "admin@example.com", password: "password" },
      failOnStatusCode: false,
    })
    .its("status")
    .should("be.oneOf", [200, 401]);
});

Given("the shift titled {string} is cleared", (title) => {
  return ensureAdminToken().then((token) =>
    cy
      .request({
        method: "GET",
        url: `${apiBaseUrl}/api/shifts`,
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((resp) => {
        const existing = resp.body.filter((shift) => shift.title === title);
        if (existing.length === 0) return;

        return Cypress.Promise.each(existing, (shift) =>
          cy.request({
            method: "DELETE",
            url: `${apiBaseUrl}/api/shifts/${shift.id}`,
            headers: { Authorization: `Bearer ${token}` },
          })
        );
      })
  );
});

When("I visit the frontend login page", () => {
  cy.visit(`${frontendBaseUrl}/login`);
});

When("I fill the login form with email {string} and password {string}", (email, password) => {
  cy.get('input[placeholder="Email"]').clear().type(email);
  cy.get('input[placeholder="Password"]').clear().type(password);
});

When("I submit the login form", () => {
  cy.contains("button", "Login").click();
});

Then("I should see the shifts list", () => {
  cy.contains("h2.section-title", "Shift planner", { timeout: 10000 }).should("be.visible");
  cy.url().should("match", /\/$/);
});

When("I create a shift titled {string}", (title) => {
  cy.get('input[placeholder="New shift title"]').clear().type(title);
  cy.contains("button", "Create").click();
});

Then("I should see the shift titled {string}", (title) => {
  cy.contains(".shift-card", title, { timeout: 10000 }).should("be.visible");
});

When("I delete the shift titled {string}", (title) => {
  cy.contains(".shift-card", title, { timeout: 10000 }).within(() => {
    cy.contains("button", /Delete|Remove/).click();
  });
});

Then("I should not see the shift titled {string}", (title) => {
  cy.contains(".shift-card", title).should("not.exist");
});


