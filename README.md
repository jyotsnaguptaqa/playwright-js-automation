# Playwright JS Automation Framework

A simple, production-ready Web + API test automation framework built with Playwright Test, JavaScript, and the Page Object Model. Designed to be easy for any QA engineer to pick up and maintain — no unnecessary abstractions, no extra test runners or assertion libraries.

## Technology

- JavaScript (ES2023+), no TypeScript
- Node.js
- Playwright Test (test runner, assertions, tracing, reporting)
- Playwright `APIRequestContext` for API automation
- GitHub Copilot instructions/prompts for consistent, safe AI-assisted development

## Folder structure

```
├── .github/
│   ├── copilot-instructions.md   # Global rules Copilot follows in this repo
│   ├── instructions/              # Focused rules (page objects, locators, API, tests, AI healing)
│   └── prompts/                   # Reusable Copilot prompt files (/create-page, /create-test, ...)
├── pages/                         # Page Object classes (locators + actions, no assertions)
├── tests/                         # Playwright UI test specs (business scenarios + assertions)
├── api/                           # API clients and API test specs (APIRequestContext)
├── fixtures/                      # Custom Playwright fixtures (e.g. authenticated page/API context)
├── utils/                         # Small helpers not already provided by Playwright
├── test-data/                     # Static test input data
├── config/                        # Reads .env and exposes config values (config/env.js)
├── .env.example                   # Template for required environment variables
├── playwright.config.js
└── package.json
```

## Installation

```bash
npm install
npx playwright install
```

## Environment configuration

Copy `.env.example` to `.env` and fill in real values. `.env` is git-ignored and must never be committed.

```
BASE_URL=https://your-app.example.com
USERNAME=your-username
PASSWORD=your-password
API_BASE_URL=https://your-app.example.com/api
```

## Running tests

```bash
npm test              # run all tests headlessly
npm run test:headed   # run with a visible browser
npm run test:debug    # run in Playwright's debug/inspector mode
npm run report        # open the last HTML report
```

## API testing

API tests use Playwright's built-in `APIRequestContext` (via the `request` fixture or a shared fixture in `fixtures/`). API clients live under `api/`, one file per resource, and return raw responses so tests can assert on status codes and response fields.

## Page Object Model

- Locators and reusable actions live in `pages/` classes only.
- Tests in `tests/` call Page Object methods and hold all `expect()` assertions.
- Page Objects never assert; tests never contain selectors.

## Locator strategy

Preferred order (use the highest option that's valid for the real element):

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByTestId()`
5. Stable CSS/attribute selectors
6. XPath — last resort only

Locators are never invented — they're only added after inspecting real DOM/accessibility evidence from the application.

## Auto-healing philosophy

Locator auto-healing is a human-reviewed workflow, not an autonomous engine:

`Original locator → failure → capture context → inspect DOM/accessibility → generate candidates → rank → check uniqueness/stability → confidence score → high confidence: report for review, low confidence: fail safely`

Auto-healing never rewrites Page Object source files automatically during a test run — a person reviews and applies any locator change deliberately. See `.github/instructions/ai-healing.instructions.md`.

## GitHub Copilot prompts

Reusable prompts under `.github/prompts/` guide common tasks:

| Prompt | Purpose |
|---|---|
| `create-framework` | Extend the framework foundation safely |
| `discover-application` | Read-only inspection of a real (UAT) application |
| `create-page` | Build a Page Object from real DOM/accessibility evidence |
| `create-test` | Convert a business scenario into a Playwright test |
| `create-api-test` | Build API automation with `APIRequestContext` |
| `create-locator` | Pick the best stable locator from real evidence |
| `auto-heal-locator` | Propose a safe replacement for a failed locator |
| `debug-test` | Root-cause a Playwright test failure |
| `review-code` | Review automation code for maintainability |
| `convert-manual-test` | Turn a manual test case into automation |

## Status

This is the framework foundation only. No application-specific Page Objects, locators, or tests have been created yet — those are added only after real application discovery.
