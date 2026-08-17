---
applyTo: "pages/**/*.js"
---

# Locator Rules

Choose locators in this priority order, using the first one that is valid for the real element:

1. `page.getByRole(role, { name })` — matches how users/assistive tech perceive the element.
2. `page.getByLabel(text)` — for form fields with an associated label.
3. `page.getByPlaceholder(text)` — for inputs identified by placeholder text.
4. `page.getByTestId(id)` — when the app exposes stable `data-testid` attributes.
5. Stable CSS/attribute selectors — only when none of the above are available.
6. XPath — last resort only, and only when nothing else is stable or unique.

## Non-negotiable rules

- Never invent a locator. Only use locators confirmed to exist in the actual DOM/accessibility tree (from a real snapshot, HTML, or accessibility inspection).
- Prefer the option highest in the list that is unique and stable, even if a lower-priority option would also work.
- Avoid brittle selectors: no auto-generated class names, no deep CSS chains, no positional selectors (`nth-child`) unless truly unavoidable.
- If a role/label-based locator is ambiguous (matches multiple elements), scope it with `.filter()` or a parent locator before falling back to CSS/XPath.
- Document why a non-semantic locator was necessary with a short inline comment when it isn't obvious.
