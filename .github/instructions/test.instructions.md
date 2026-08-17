---
applyTo: "tests/**/*.js"
---

# Test Writing Rules

- Each test describes one business scenario, written so a non-technical reader understands intent from the test name and steps.
- Tests import and use Page Object methods; they never contain selectors or query the DOM directly.
- All `expect()` assertions live in the test, not in Page Objects or API clients.
- Use Playwright's web-first/locator assertions (`await expect(locator).toBeVisible()`, `.toHaveText()`, etc.) instead of manual checks.
- Never use fixed sleeps (`page.waitForTimeout`) or `setTimeout` for synchronization — rely on auto-waiting, or `waitForResponse`/`waitForURL` when genuinely required.
- Group related tests with `test.describe()`; use `test.beforeEach()` for setup shared across a describe block instead of duplicating steps.
- Keep test data in `test-data/`, not hardcoded inline for anything beyond trivial literals.
- One logical assertion focus per test where practical — prefer several small, clear tests over one large test asserting unrelated things.
- Read credentials/config via `config/env.js`; never hardcode credentials in a test.
