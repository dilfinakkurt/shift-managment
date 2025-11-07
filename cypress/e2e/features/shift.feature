Feature: Shift API
  Background:
    Given I am authenticated as email "admin@example.com" with password "password"

  Scenario: Create, list, update, and delete a shift
    When I create a shift titled "Evening" starting now and ending later
    Then the response status should be 201
    And I remember the created shift id
    When I GET "/api/shifts"
    Then the response status should be 200
    When I update the remembered shift title to "Evening Updated"
    Then the response status should be 200
    When I delete the remembered shift
    Then the response status should be 204


