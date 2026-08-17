---
mode: agent
description: Convert a business scenario into a Playwright test using existing Page Objects.
---

# Create Test

## Inputs

- Business scenario (plain language): ${input:scenario}
- Page Objects to use (must already exist under `pages/`): ${input:pageObjects}
- Expected outcome / what to assert: ${input:expectedOutcome}

## Rules

- Follow `.github/instructions/test.instructions.md`.
- Place the test under `tests/`, named after the feature/scenario.
- The test calls existing Page Object methods only — do not add selectors or DOM queries in the test.
- If a needed Page Object method doesn't exist yet, say so and use `create-page.prompt.md` first rather than inlining a selector.
- Use `test.describe()`/`test()` with a clear, business-readable name.
- Put all `expect()` assertions in the test, using web-first/locator assertions.
- Never use fixed sleeps for synchronization.
- Read any credentials/config via `config/env.js`, never hardcoded.
