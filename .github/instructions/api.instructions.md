---
applyTo: "api/**/*.js"
---

# API Automation Rules

- Use Playwright's built-in `APIRequestContext` (via the `request` fixture, or a custom fixture in `fixtures/`). Do not add Axios or another HTTP client unless Playwright's context genuinely cannot do the job.
- Keep API clients under `api/`, one file per resource/domain (e.g. `usersApi.js`, `ordersApi.js`).
- An API client method should build the request (URL, method, headers, body) and return the raw response — assertions stay in the test.
- Centralize base URL and authentication/header logic once (e.g. a shared `apiContext` fixture or a small helper), and reuse it — never duplicate auth logic across clients.
- Read `API_BASE_URL` and any credentials from `config/env.js`; never hardcode them.
- Every API test should validate the response status code and the important fields in the response body — don't just check status 200 and stop.
- Keep API clients thin; put reusable request-building logic in the client, not in tests.
- Don't log full request/response bodies containing tokens or secrets.
