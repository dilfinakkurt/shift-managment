Feature: Frontend UI
  Background:
    Given the backend is seeded

  Scenario: Admin logs in and manages shifts via the UI
    Given the shift titled "UI Test Shift" is cleared
    When I visit the frontend login page
    And I fill the login form with email "admin@example.com" and password "password"
    And I submit the login form
    Then I should see the shifts list
    When I create a shift titled "UI Test Shift"
    Then I should see the shift titled "UI Test Shift"
    When I delete the shift titled "UI Test Shift"
    Then I should not see the shift titled "UI Test Shift"


