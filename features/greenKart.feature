Feature: GreenKart Place Order

  Scenario: Place an order successfully
    Given I open the GreenKart application
    When I add items to the cart
    And I select items from the search results
    And I verify items are present in the cart
    And I proceed to checkout
    And I place the order
    And I select country and accept terms
    Then I should complete the checkout process
