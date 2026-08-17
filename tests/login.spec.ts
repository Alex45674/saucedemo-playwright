// login.spec.ts
//
// Contains the automated tests for SauceDemo login behaviour.
//
// This file checks both:
// 1. A user can log in with valid credentials.
// 2. A user is shown an error when using invalid credentials.
//
// LoginPage handles HOW we interact with the login page.
// This test file defines WHAT behaviour we expect and verifies the results.


// Import Playwright's test function and assertion library.
// test = defines an automated test scenario.
// expect = checks whether the actual result matches what we expect.
import { test, expect } from '@playwright/test';

// Import our LoginPage Page Object so the tests can use
// the reusable navigation and login methods defined there.
import { LoginPage } from '../pages/LoginPage';


// Define a test and give it a readable name.
//
// Playwright provides { page } automatically for each test.
// page is a fresh browser tab/page that this test can control.
test('user can log in successfully', async ({ page }) => {

  // Create an instance of the LoginPage class for this browser page.
  //
  // const = creates a variable that we do not intend to reassign.
  // new = creates an object from the LoginPage class/blueprint.
  const loginPage = new LoginPage(page);

  // Navigate to the login page using the reusable Page Object method.
  await loginPage.goto();

  // Attempt to log in using valid credentials.
  await loginPage.login('standard_user', 'secret_sauce');


  // ASSERTION:
  // Verify that a successful login navigates to a URL containing "inventory".
  //
  // /inventory/ is a regular expression, which checks that
  // "inventory" appears somewhere in the URL.
  await expect(page).toHaveURL(/inventory/);


  // ASSERTION:
  // Find the page title using its CSS class and verify its exact text is "Products".
  await expect(page.locator('.title')).toHaveText('Products');

});


// Negative test: verify the application handles invalid credentials correctly.
test('user cannot log in with invalid credentials', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  // Attempt login using deliberately invalid credentials.
  await loginPage.login('invalid_user', 'invalid_password');


  // ASSERTION:
  // Verify that the login error message contains the expected wording.
  //
  // We use the errorMessage Locator that was defined in LoginPage.ts.
  await expect(loginPage.errorMessage)
    .toContainText('Username and password do not match');

});