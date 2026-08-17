---
mode: agent
description: Analyze a failed locator and suggest a safe, reviewed replacement (no automatic source rewrites).
---

# Auto-Heal Locator

## Inputs

- Failing Page Object and method: ${input:pageObjectMethod}
- Original locator that failed: ${input:originalLocator}
- Error/failure message from the test run: ${input:failureMessage}
- Current DOM/accessibility evidence for the page (paste snapshot/HTML): ${input:currentEvidence}

## Task

Follow the pipeline in `.github/instructions/ai-healing.instructions.md`:

1. Analyze why the original locator failed using the failure message and current evidence.
2. Generate ranked candidate locators from the current evidence only (never invented).
3. Check each candidate for uniqueness and stability.
4. Calculate a confidence level (low/medium/high).
5. Report using this exact format:

```
Original locator: <locator>
Healed locator:   <candidate or "none">
Reason:           <why original failed / why candidate chosen>
Confidence:       <low | medium | high>
```

## Hard rules

- Do NOT edit the Page Object source file automatically. Only propose the change for human review.
- If confidence is low, explicitly say the locator needs manual investigation instead of guessing.
