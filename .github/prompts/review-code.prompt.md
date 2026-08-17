---
mode: agent
description: Review automation code for maintainability, POM boundaries, locator quality, and best practices.
---

# Review Code

## Input

- File(s) or diff to review: ${input:target}

## Review checklist

- **POM boundaries**: no selectors/DOM queries in test files; no `expect()` assertions inside Page Objects or API clients.
- **Locators**: follow the priority order in `.github/instructions/locators.instructions.md`; no invented or brittle selectors.
- **Waiting**: no fixed sleeps/`setTimeout`; relies on auto-waiting or explicit `waitForResponse`/`waitForURL` where justified.
- **Simplicity**: no unnecessary abstractions, utilities duplicating Playwright built-ins, or over-engineered patterns.
- **Duplication**: repeated logic should be extracted once, not copy-pasted (but don't over-abstract one-time code).
- **Security**: no hardcoded credentials/tokens; secrets read from `config/env.js`; no secrets logged.
- **API automation**: uses `APIRequestContext`; validates status and key response fields; auth/header logic centralized.
- **Readability**: names and structure make sense to a third-party QA engineer with no prior context.

Report findings grouped by checklist item, with the specific file/line, the issue, and a concrete suggested fix.
