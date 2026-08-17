// LoginPage.ts
//
// This file is a Page Object for the SauceDemo login page.
//
// Its job is to store the important login-page elements
// (username field, password field, login button and error message)
// and provide reusable actions such as navigating to the login page
// and logging in.
//
// This keeps the test files cleaner because the tests can say WHAT
// they want to do, while this file handles HOW the page is interacted with.


// Import Playwright's Page and Locator types.
// Page = the browser tab/page Playwright controls.
// Locator = a way of finding and interacting with an element on the webpage.
import { Page, Locator } from '@playwright/test';

// Export this class so other files, such as our test files,
// can import and use the LoginPage.
export class LoginPage {

  // Store the Playwright browser page inside this class.
  // readonly means we do not intend to replace this value after setup.
  readonly page: Page;

  // Locators for the important elements on the login page.
  // Each one represents an element that Playwright can interact with.
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;


  // The constructor runs whenever we create a new LoginPage.
  // For example:
  // const loginPage = new LoginPage(page);
  //
  // It receives the Playwright page from the test
  // and sets up everything this Page Object needs.
  constructor(page: Page) {

    // Save the browser page passed in from the test
    // so we can use it elsewhere in this class.
    this.page = page;

    // Find the username input by its placeholder text.
    // This Locator can later be used to type into the field.
    this.usernameInput = page.getByPlaceholder('Username');

    // Find the password input by its placeholder text.
    this.passwordInput = page.getByPlaceholder('Password');

    // Find the Login button using its accessible role and accessible name.
    this.loginButton = page.getByRole('button', { name: 'Login' });

    // Find the error message using its data-test attribute.
    // This is used by the invalid-login test to verify the error shown.
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // Navigate to the application's home/login page.
  //
  // '/' works because the main SauceDemo URL is stored as the
  // baseURL inside playwright.config.ts.
  //
  // async means this method performs work that takes time.
  async goto() {

    // await tells the test to wait for this navigation operation
    // before continuing to the next instruction.
    await this.page.goto('/');
  }


  // Reusable method for logging in.
  //
  // The test supplies the username and password when calling it.
  // ": string" tells TypeScript that both values must be text.
  async login(username: string, password: string) {

    // Find the username field and enter the username
    // that was passed into this method.
    await this.usernameInput.fill(username);

    // Enter the supplied password.
    await this.passwordInput.fill(password);

    // Click the Login button to submit the form.
    await this.loginButton.click();
  }

}