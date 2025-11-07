Feature: User API
  Scenario: Register and login a user
    When I register a user with name "Test User" email "test@example.com" and password "secret123"
    Then the response status should be 201
    And the response should include a JWT token
    When I login with email "test@example.com" and password "secret123"
    Then the response status should be 200
    And the response should include a JWT token

  Scenario: List users requires auth
    When I GET "/api/users" without auth
    Then the response status should be 401


