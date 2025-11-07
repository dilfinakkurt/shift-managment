Feature: Shift Assignment API
  Background:
    Given I am authenticated as email "manager@example.com" with password "password"

  Scenario: Assign and remove a user from a shift
    Given there is a published shift
    And there is a staff user "staff@example.com"
    When I assign user "staff@example.com" to the shift
    Then the response status should be 201
    And I remember the created assignment id
    When I GET "/api/shift_assignments"
    Then the response status should be 200
    When I delete the remembered assignment
    Then the response status should be 204


