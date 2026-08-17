---
mode: agent
description: Create a Page Object from actual application evidence (DOM/accessibility snapshot).
---

# Create Page Object

Use this only after real discovery evidence exists (from `discover-application.prompt.md` or a provided DOM/accessibility snapshot). Never invent locators or behavior.

## Inputs

- Page/feature name: ${input:pageName}
- DOM/accessibility evidence (paste snapshot, HTML, or reference to discovery notes): ${input:evidence}
- Key actions this page needs to support (e.g. login, search, add item): ${input:actions}

## Rules

- Follow `.github/instructions/pageobjects.instructions.md` and `.github/instructions/locators.instructions.md`.
- Create one class in `pages/`, named after the page/feature (e.g. `LoginPage`).
- Constructor takes `page`; locators are defined once as class fields/getters using the evidence provided.
- Add small, reusable action methods for each key action — no assertions inside the Page Object.
- If the evidence doesn't confirm an element exists, do not guess it — ask for more evidence instead.
- Choose locators using the priority order: `getByRole` > `getByLabel` > `getByPlaceholder` > `getByTestId` > stable CSS > XPath.
