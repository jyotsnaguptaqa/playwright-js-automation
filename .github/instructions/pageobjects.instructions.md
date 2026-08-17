---
applyTo: "pages/**/*.js"
---

# Page Object Rules

- One class per page or logical feature area (e.g. `LoginPage`, `NavigationMenu`).
- Constructor takes `page` and stores it: `constructor(page) { this.page = page; }`.
- Declare locators as readonly class fields/getters, defined once, reused by action methods.
- Action methods describe user intent, not implementation: `login(username, password)`, `addItem(name)`, `openMenu(name)`.
- Page Objects never contain `expect()` assertions. They return values (locators, text, booleans) for the test to assert on.
- Do not query the DOM directly in tests — add or reuse a Page Object method instead.
- Keep methods small and focused; compose larger flows from smaller methods rather than duplicating steps.
- Do not add business validation logic (e.g. "is this a valid order") into a Page Object — that belongs in the test.
- Only add a locator/method when it is confirmed to exist in the real application. Never invent one.
- If a page needs shared behavior (e.g. header, nav), extract a small shared Page Object and compose it — don't copy-paste.
