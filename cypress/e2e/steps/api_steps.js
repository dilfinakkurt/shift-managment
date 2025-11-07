const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

const baseUrl = Cypress.env("API_BASE_URL") || "http://localhost:3000";

let lastResponse;
let authToken;
let remembered = {};
const emailAliases = {};

function resolveEmail(email) {
  return emailAliases[email] || email;
}

function generateUniqueEmail(email) {
  if (emailAliases[email]) {
    return emailAliases[email];
  }

  const [local, domain] = email.split("@");
  const unique = `${local}+${Date.now()}${Math.floor(Math.random() * 1000)}@${domain}`;
  emailAliases[email] = unique;
  return unique;
}

Then("the response status should be {int}", (status) => {
  expect(lastResponse.status).to.eq(status);
});

Then("the response should include a JWT token", () => {
  expect(lastResponse.body.token).to.be.a("string");
});

When(
  "I register a user with name {string} email {string} and password {string}",
  (name, email, password) => {
    const actualEmail = generateUniqueEmail(email);
    cy.request({
      method: "POST",
      url: `${baseUrl}/api/register`,
      body: {
        name,
        email: actualEmail,
        password,
        password_confirmation: password,
        role: "staff",
      },
      failOnStatusCode: false,
    }).then((resp) => (lastResponse = resp));
  }
);

When("I login with email {string} and password {string}", (email, password) => {
  const actualEmail = resolveEmail(email);
  cy.request({
    method: "POST",
    url: `${baseUrl}/api/login`,
    body: { email: actualEmail, password },
    failOnStatusCode: false,
  }).then((resp) => {
    lastResponse = resp;
    authToken = resp.body.token;
  });
});

When("I GET {string}", (path) => {
  cy.request({
    method: "GET",
    url: `${baseUrl}${path}`,
    headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});

When("I GET {string} without auth", (path) => {
  cy.request({
    method: "GET",
    url: `${baseUrl}${path}`,
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});

Given(
  "I am authenticated as email {string} with password {string}",
  (email, password) => {
    const actualEmail = resolveEmail(email);
    cy.request({
      method: "POST",
      url: `${baseUrl}/api/login`,
      body: { email: actualEmail, password },
      failOnStatusCode: false,
    }).then((resp) => {
      lastResponse = resp;
      authToken = resp.body.token;
      expect(authToken).to.be.a("string");
    });
  }
);

When("I create a shift titled {string} starting now and ending later", (title) => {
  const start_at = new Date().toISOString();
  const end_at = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();

  cy.request({
    method: "POST",
    url: `${baseUrl}/api/shifts`,
    headers: { Authorization: `Bearer ${authToken}` },
    body: { title, start_at, end_at, status: "published" },
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});

Then("I remember the created shift id", () => {
  remembered.shiftId = lastResponse.body.id;
  expect(remembered.shiftId).to.be.a("number");
});

When("I update the remembered shift title to {string}", (newTitle) => {
  cy.request({
    method: "PATCH",
    url: `${baseUrl}/api/shifts/${remembered.shiftId}`,
    headers: { Authorization: `Bearer ${authToken}` },
    body: { title: newTitle },
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});

When("I delete the remembered shift", () => {
  cy.request({
    method: "DELETE",
    url: `${baseUrl}/api/shifts/${remembered.shiftId}`,
    headers: { Authorization: `Bearer ${authToken}` },
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});

Given("there is a published shift", () => {
  const start_at = new Date().toISOString();
  const end_at = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
  cy.request({
    method: "POST",
    url: `${baseUrl}/api/shifts`,
    headers: { Authorization: `Bearer ${authToken}` },
    body: { title: "Temp Shift", start_at, end_at, status: "published" },
    failOnStatusCode: false,
  }).then((resp) => {
    lastResponse = resp;
    remembered.shiftId = resp.body.id;
  });
});

Given("there is a staff user {string}", (email) => {
  const actualEmail = generateUniqueEmail(email);
  cy.request({
    method: "POST",
    url: `${baseUrl}/api/register`,
    body: {
      name: "Staff Member",
      email: actualEmail,
      password: "password",
      password_confirmation: "password",
      role: "staff",
    },
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});

When("I assign user {string} to the shift", (email) => {
  const actualEmail = resolveEmail(email);
  cy.request({
    method: "GET",
    url: `${baseUrl}/api/users`,
    headers: { Authorization: `Bearer ${authToken}` },
    failOnStatusCode: false,
  }).then((resp) => {
    const user = resp.body.find((u) => u.email === actualEmail);
    expect(user, `User with email ${actualEmail}`).to.exist;
    return cy.request({
      method: "POST",
      url: `${baseUrl}/api/shift_assignments`,
      headers: { Authorization: `Bearer ${authToken}` },
      body: { user_id: user.id, shift_id: remembered.shiftId },
      failOnStatusCode: false,
    });
  }).then((resp) => (lastResponse = resp));
});

Then("I remember the created assignment id", () => {
  remembered.assignmentId = lastResponse.body.id;
  expect(remembered.assignmentId).to.be.a("number");
});

When("I delete the remembered assignment", () => {
  cy.request({
    method: "DELETE",
    url: `${baseUrl}/api/shift_assignments/${remembered.assignmentId}`,
    headers: { Authorization: `Bearer ${authToken}` },
    failOnStatusCode: false,
  }).then((resp) => (lastResponse = resp));
});


