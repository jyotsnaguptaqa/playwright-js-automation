---
mode: agent
description: Diagnose a Playwright test failure using real evidence (trace, error, report) before suggesting a fix.
---

# Debug Test

## Inputs

- Failing test name/file: ${input:testFile}
- Error message / stack trace: ${input:errorMessage}
- Relevant trace/screenshot/HTML report details (if available): ${input:evidence}

## Task

1. Identify the root cause category first: locator issue, timing/race condition, environment/data issue, real application bug, or flaky test — state which one and why.
2. Do not propose a fix before identifying the root cause from the actual evidence provided.
3. If it's a locator issue, use `auto-heal-locator.prompt.md`'s approach rather than guessing a new selector.
4. If it's a timing issue, prefer a proper Playwright wait (`waitForResponse`, `waitForURL`, locator assertion) — never suggest a fixed sleep.
5. If the evidence is insufficient to determine the root cause, say exactly what additional evidence is needed (e.g. trace file, screenshot, network log).
