---
mode: agent
description: Analyze real DOM/accessibility information and select the best, most stable Playwright locator.
---

# Create Locator

## Inputs

- Element description (what it is / what it's for): ${input:elementDescription}
- Real DOM/accessibility evidence for this element (paste snapshot/HTML): ${input:evidence}

## Task

Following `.github/instructions/locators.instructions.md`, produce this structured analysis — do not skip any field:

```
Element:            <what the element is>
Purpose:            <why it matters to the test>
Recommended locator: <exact Playwright locator code>
Locator type:        <role | label | placeholder | testid | css | xpath>
Why it is stable:    <reasoning based on the actual evidence>
Potential risk:      <what could break it, or "none identified">
```

Rules:
- Never invent a locator that isn't present in the provided evidence.
- Prefer the highest-priority option in the list that is unique and stable.
- If the evidence is insufficient to confirm uniqueness/stability, say so and request more evidence instead of guessing.
