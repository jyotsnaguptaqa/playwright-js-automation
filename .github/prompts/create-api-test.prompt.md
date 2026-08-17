---
mode: agent
description: Create API automation using Playwright's APIRequestContext.
---

# Create API Test

## Inputs

- API endpoint(s) and method(s): ${input:endpoints}
- Expected request payload/headers/auth (if any): ${input:requestDetails}
- Expected response status and key fields to validate: ${input:expectedResponse}

## Rules

- Follow `.github/instructions/api.instructions.md`.
- If a client for this resource doesn't exist under `api/`, create one (thin wrapper building the request and returning the response).
- Reuse existing shared auth/header logic — do not duplicate it in a new client.
- Write the test under `api/` (or `tests/` if it's a mixed UI+API scenario), asserting response status and the important response fields.
- Read `API_BASE_URL` and credentials via `config/env.js`.
- Do not log full responses containing secrets/tokens.
