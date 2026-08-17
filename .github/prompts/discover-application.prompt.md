---
mode: agent
description: Safely inspect a real application (read-only discovery) to gather DOM/accessibility evidence.
---

# Discover Application (Read-Only)

Goal: explore the target application and record real evidence (DOM, accessibility tree, page titles, navigation flow) — never invent behavior.

## Hard safety rules

- This is a **read-only** activity. You may open the URL, log in, navigate menus, open pages, and inspect DOM/accessibility information.
- You must **NOT** create, edit, delete, approve, reject, submit, pay for, or upload any business record or data.
- If continuing requires a potentially state-changing action (submit, delete, approve, pay, upload), **stop and report it** instead of performing it.

## Inputs

- UAT URL: ${input:uatUrl}
- Username: ${input:username}
- Password: ${input:password}
- Area/flow to explore (optional, leave blank for general discovery): ${input:areaToExplore}

## What to record for each screen visited

- Page title / URL
- Purpose of the page (in one sentence)
- Key elements: buttons, links, fields, tables — with their accessible name/role where available
- Navigation flow (how you reached this page, where its actions lead)
- Any potentially destructive actions found, clearly flagged and NOT executed

## Output format

For each screen, produce a short structured summary (title, purpose, key elements, flagged risky actions). This evidence will later be used with `create-page.prompt.md` and `create-locator.prompt.md` — do not generate Page Object code in this step.
