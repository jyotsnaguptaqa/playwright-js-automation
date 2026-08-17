# Copilot Instructions — Playwright JS Automation Framework

These rules apply to all code Copilot generates or edits in this repository.

## Technology

- JavaScript (ES2023+), no TypeScript
- Node.js
- Playwright Test as the only test runner
- Playwright `APIRequestContext` for API automation
- No Selenium, WebdriverIO, Cucumber, Mocha, Chai, or Axios (use Playwright's built-ins)

## Coding Principles

- KISS — prefer the simplest solution that works
- DRY — don't duplicate logic, but don't over-abstract either
- YAGNI — don't build for hypothetical future needs
- Readable, maintainable code over clever code
- Small, focused, reusable methods

## Page Object Model

- Selectors live only in Page Objects, never in test files
- Page Objects contain locators and reusable action methods (e.g. `login()`, `addItem()`)
- Page Objects do not contain assertions
- Tests contain business scenarios and all `expect()` assertions
- Tests call Page Object methods; they do not query the DOM directly

## Locators

Preferred order, from most to least preferred:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByTestId()`
5. Stable CSS/attribute selectors
6. XPath — last resort only

Never invent a locator. Only use locators confirmed to exist in the real DOM/accessibility tree.

## Waiting

- Rely on Playwright's built-in auto-waiting
- Use locator/web-first assertions (`await expect(locator)...`)
- Use `waitForResponse` / `waitForURL` only when genuinely required
- Never use fixed sleeps or `setTimeout` for synchronization

## Assertions

- Use Playwright's `expect()`
- Assertions belong in tests, not in Page Objects or API clients

## API Automation

- Use Playwright `APIRequestContext` (via the `request` fixture or a custom fixture)
- Keep API clients under `api/`
- Don't duplicate authentication/header logic across clients — centralize it once
- Validate response status and the important response fields

## Security

- Never hardcode credentials or tokens
- Never commit `.env`
- Read secrets from environment variables via `config/env.js`
- Never log passwords, tokens, or other secrets

## AI / Copilot Behavior

- Never hallucinate locators or invent application behavior
- Inspect actual DOM/accessibility information before suggesting a locator
- Analyze root cause before suggesting a fix
- Auto-healing suggestions must fail safely when confidence is low (see `ai-healing.instructions.md`)

## Simplicity

- Do not create a utility when Playwright already provides the functionality
- Do not create abstractions for one-time operations
- Reuse existing framework code instead of duplicating methods
- Keep the framework flat and easy for a new QA engineer to understand
