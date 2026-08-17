---
mode: agent
description: Convert a manual test case into a Playwright automated test using existing Page Objects.
---

# Convert Manual Test Case

## Inputs

- Manual test case (steps + expected results): ${input:manualTestCase}
- Existing Page Objects available (or note if new ones are needed): ${input:availablePageObjects}

## Task

1. Map each manual step to an existing Page Object action method where possible.
2. If a required action/locator doesn't exist yet, flag it and recommend running `create-page.prompt.md`/`create-locator.prompt.md` with real evidence first — do not invent it.
3. Convert each "expected result" in the manual case into an explicit `expect()` assertion in the test.
4. Follow `.github/instructions/test.instructions.md` for structure and naming.
5. Keep the automated test readable enough that the original manual tester can map steps back to it.
