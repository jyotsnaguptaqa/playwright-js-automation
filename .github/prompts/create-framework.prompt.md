---
mode: agent
description: Create or safely extend the Playwright automation framework foundation.
---

# Create/Extend Framework

Use this prompt when adding to the framework itself (not application-specific pages/tests).

1. Re-read `.github/copilot-instructions.md` and the relevant files in `.github/instructions/` before making changes.
2. Keep the framework flat and simple — do not introduce new design patterns, DI, or utility layers unless the current structure genuinely cannot solve the problem.
3. If adding a new top-level folder or config, explain why the existing folders (`pages/`, `tests/`, `api/`, `fixtures/`, `utils/`, `test-data/`, `config/`) are insufficient before creating it.
4. Do not add new npm dependencies unless Playwright's built-in capabilities are insufficient — justify any new dependency in one sentence.
5. Update `README.md` if the change affects setup, scripts, or folder structure.
6. Do not create example/business pages or tests as part of framework changes — that only happens after real application discovery.

What do you want to add or change in the framework: ${input:changeDescription}
