# SauceDemo Playwright Test Automation
[![Playwright Tests](https://github.com/Alex45674/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/Alex45674/saucedemo-playwright/actions/workflows/playwright.yml)

End-to-end test automation project built with **Playwright and TypeScript**, demonstrating a maintainable approach to automated regression testing for a web-based e-commerce application.

The suite tests critical customer journeys on [SauceDemo](https://www.saucedemo.com/), including authentication, shopping cart behaviour and the complete checkout process.

## Test Coverage

The current regression suite covers five core scenarios:

### Authentication

* Successful login with valid credentials
* Error handling for invalid credentials

### Shopping Cart

* Add a product to the cart
* Remove a product from the cart

### Checkout

* Complete an end-to-end purchase journey

  * Login
  * Add product
  * Verify cart
  * Begin checkout
  * Enter customer details
  * Complete order
  * Verify order confirmation

All tests run across:

* Chromium
* Firefox
* WebKit

This gives **15 browser test executions** from five logical regression scenarios.

## Technology

* Playwright
* TypeScript
* Node.js
* npm
* GitHub Actions

## Project Structure

```text
saucedemo-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── tests/
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Approach

The project uses the **Page Object Model** to separate test behaviour from page-specific interactions and selectors.

For example, tests can perform actions such as:

```typescript
await loginPage.login('standard_user', 'secret_sauce');
await inventoryPage.addBackpackToCart();
await inventoryPage.openCart();
```

rather than duplicating selectors and browser interactions across multiple tests.

This makes the suite easier to read, maintain and extend.

## Running the Project

### Prerequisites

Install:

* Node.js
* npm

Clone the repository and install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

### Run the complete test suite

```bash
npm test
```

### Run tests with visible browsers

```bash
npm run test:headed
```

### Run Chromium only

```bash
npm run test:chromium
```

### Open Playwright UI mode

```bash
npm run test:ui
```

### Run TypeScript validation

```bash
npm run typecheck
```

### Run the full quality check

```bash
npm run check
```

`npm run check` performs TypeScript validation followed by the complete automated regression suite.

## Reporting and Failure Diagnostics

The framework is configured to generate an HTML test report.

Open the latest report with:

```bash
npm run report
```

When a test fails, Playwright also captures:

* Failure screenshots
* Execution traces
* Assertion details
* Test steps and browser state

This makes failed regression tests easier to investigate and reproduce.

## Configuration

The application URL is configured centrally in `playwright.config.ts`:

```typescript
baseURL: 'https://www.saucedemo.com'
```

Tests therefore do not need to hard-code the application URL throughout the framework.

The configuration also supports:

* Parallel execution
* Cross-browser testing
* CI-specific retries
* Screenshots on failure
* Traces on failed local tests / CI retries
* HTML reporting

## Continuous Integration

The repository includes a **GitHub Actions** workflow for automated Playwright execution.

This allows the regression suite to run automatically in CI rather than relying solely on local manual execution.

## Purpose

This project was created as a practical QA automation portfolio project demonstrating:

* End-to-end test design
* Positive and negative test coverage
* Page Object Model architecture
* Cross-browser testing
* TypeScript
* Failure investigation
* Automated reporting
* CI integration
* Maintainable test structure

The focus is not simply on automating browser clicks, but on verifying important user and business journeys through meaningful assertions.

## Application Under Test

This project uses the public Sauce Labs SauceDemo application for test automation practice.

SauceDemo and Sauce Labs are not affiliated with this portfolio project.
