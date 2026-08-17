---
applyTo: "pages/**/*.js"
---

# AI Locator Auto-Healing Rules

Auto-healing assists a human in fixing a broken locator. It is not an autonomous "click anything similar" mechanism.

## Pipeline

1. Original locator fails during a test run.
2. Capture failure context (error, target Page Object/method, page URL).
3. Inspect the current DOM/accessibility tree of the actual page.
4. Generate candidate locators, following the same priority order as `locators.instructions.md`.
5. Rank candidates by semantic strength (role/label/testid > CSS > XPath).
6. Check each candidate is unique on the page.
7. Check each candidate is stable (not based on generated/volatile attributes).
8. Calculate a confidence score from the above checks.
9. **High confidence** → report the candidate locator, the reason, and the confidence for human review.
10. **Low/uncertain confidence** → fail safely, do not guess, and report that investigation is needed.

## Hard rules

- Never automatically rewrite Page Object source files during test execution.
- Never apply a healed locator silently — a human must review and deliberately commit the change.
- Never pick a candidate that matches multiple elements without disambiguation.
- Never fabricate a locator that isn't actually present in the inspected DOM/accessibility tree.

## Required log output on any healing attempt

```
Original locator: <locator>
Healed locator:   <candidate or "none">
Reason:           <why the original failed / why candidate chosen>
Confidence:       <low | medium | high>
```
