# SauceDemo Playwright Automation

Playwright automation tests for https://www.saucedemo.com

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

- Run tests in headless mode:
```bash
npm test
```

- Run tests in headed mode:
```bash
npm run test:headed
```

- Run tests with UI mode:
```bash
npm run test:ui
```

- Show test report:
```bash
npm run report
```

## Test Scenario

The test performs the following actions:
1. Login with username: "standard_user", password: "secret_sauce"
2. Add first product to cart and store product name
3. Navigate to cart
4. Verify product name in cart matches stored name
5. Logout

## Project Structure

```
├── tests/
│   └── saucedemo.spec.js
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   └── CartPage.js
├── playwright.config.js
├── package.json
└── README.md
```