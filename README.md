# Amazon Automation Tests (Playwright)

This project contains automated end-to-end test cases for Amazon using Playwright.

## 🚀 Test Scenarios

1. Search for **iPhone**, extract the product price, and attempt to add it to the cart
2. Search for **Samsung Galaxy**, extract the product price, and attempt to add it to the cart

## ⚙️ Tech Stack

* Playwright (JavaScript)
* Node.js

## 🧠 Key Features

* Parallel execution using Playwright workers
* Dynamic handling of Amazon search results
* Robust price extraction using `.a-price` (handles different formats)
* Handles both new tab and same-tab navigation
* Graceful handling when "Add to Cart" is unavailable
* Timeout safeguards to prevent test failures on dynamic pages

## 📁 Project Structure

```
amazon-playwright-tests/
│
├── tests/
│   └── amazon.spec.js
│
├── playwright.config.js
├── package.json
├── README.md
└── .gitignore
```

## ▶️ Setup & Run

### 1. Install dependencies

```
npm install
```

### 2. Install Playwright browsers

```
npx playwright install
```

### 3. Run tests

```
npm test
```

## ⚡ Parallel Execution

Tests are configured to run in parallel using multiple workers via Playwright configuration.

## 📊 Output

* Product prices are printed in the terminal
* Test results (pass/fail) are shown in the console
* Optional HTML reports can be generated using:

```
npx playwright show-report
```

## ⚠️ Notes

* Amazon is a live production site, so UI behavior may vary
* Some products may not have a visible "Add to Cart" button
* Tests include fallback logic to handle such cases gracefully
* Network conditions may affect execution time

## 👤 Author

Adwit Sharma
