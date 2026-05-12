# Playwright Login Automation

## Overview

This project contains automated end-to-end tests for the login functionality of:

https://the-internet.herokuapp.com/login

The framework was implemented using Playwright and JavaScript following the Page Object Model (POM) design pattern.

---
## Project Description

This project automates the login functionality of the application using Playwright and JavaScript.

It includes:

- Positive login validation using valid credentials
- Negative login validation using invalid username
- Negative login validation using invalid password
- URL and message verification
- Cross-browser execution support

The project follows the Page Object Model (POM) design pattern to keep the test code organized and maintainable.

## Technologies Used

- Playwright
- JavaScript
- Node.js

---

## Project Structure

```text
PLAYWRIGHT-LOGIN-TEST/
│
├── pages/
│   └── LoginPage.js
│
├── tests/
│   └── login.spec.js
│
├── playwright.config.js
├── package.json
├── README.md
└── .gitignore
```

---

## Setup Instructions

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Run Tests

```bash
npx playwright test
```

---

## Run Tests in Headed Mode

```bash
npx playwright test --headed
```

---

## Open HTML Report

```bash
npx playwright show-report
```

---

## Test Cases

### Positive Test

- Successful login with valid credentials

### Negative Tests

- Login with invalid username
- Login with invalid password

---

## Framework Design

The framework follows the Page Object Model (POM) design pattern to improve:

- Maintainability
- Reusability
- Scalability
- Readability