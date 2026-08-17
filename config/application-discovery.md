# Application Discovery

Target: UAT environment for "GoCare / MedFit" (International SOS), `BASE_URL` from `.env`.
Discovery performed read-only after a manually-completed login. No records were created, edited, deleted, approved, rejected, submitted, or exported during this session.

## 1. Login Flow

```
Username
  ↓
Password
  ↓
Manual CAPTCHA (math challenge, e.g. "N + N =")
  ↓
Submit
  ↓
Successful Login
```

- Login page title: "GoCare Read Write - MedTrack Login"
- Username, password, and CAPTCHA were entered manually by the user directly in the browser — Copilot never read, typed, or displayed the credential values, per the credential security rules.
- Note: during discovery the CAPTCHA input briefly showed an auto-populated value before the user completed login manually; this was not generated or used by Copilot, and the user completed the CAPTCHA themselves before submitting.
- Post-login, navigating to the default landing page (`/Employee/SearchEmployee.aspx`) briefly hit the app's generic error page; a same-page "Here" link (`__doPostBack('...lnkToHomePage','')`) recovered navigation with no data changes. This appears to be a pre-existing application quirk, not caused by discovery actions.
- Successful login was confirmed via: URL change into `/Employee/...`, page title changing to "MedFit - Search Employee", the login form no longer present, and an authenticated header showing user name, role, and "Log out" control.

USERNAME: PRESENT · PASSWORD: PRESENT (values never displayed or logged).

## 2. Application Navigation

Main left-hand menu (15 top-level items), present on every authenticated page:

- Search Employees
- Create New Employee *(state-changing — not explored further)*
- Search Team Members
- Create Team Member *(state-changing — not explored further)*
- Medical Exam Expirations
- Import Data (expandable: Import, Export Quest)
- Reminders and Documents (expandable: Generate, Download)
- Search Reviewed Exams
- Export Data *(exports data — not explored further)*
- Reports (expandable: Activity Reports, with many sub-report categories: Medical Exam, Medical History, Reminders/Notifications, Medical Exam Results, Internal ISOS, etc.)
- System Configuration (expandable: Company, Exam, Medical Data, Code Description, Encryption Utility — many admin sub-pages)
- Send Welcome Email *(sends email — not explored further)*
- Drop Box (expandable: Download, Upload)
- Maintenance (expandable: Maintenance, Error Logs, Service Management, Unlock User)
- COVID-19 Vaccination (Search COVID-19 Vaccination)

Header (present on every page): welcome text with logged-in user's name/role and last login timestamp, "Need Help?", "My details", "Change Password", "Log out".

## 3. Pages Discovered

### Login Page

URL: `https://gocare.msbedrock.com/`
Title: GoCare Read Write - MedTrack Login
Heading: "Enter your user name and password to log in"
Navigation Path: entry point (unauthenticated)

Important Elements:

| Element | Purpose | Recommended Locator | Locator Type | Stability | Risk |
|---|---|---|---|---|---|
| Username field | Enter login username | `page.locator('#ctl00_MedtrackContentPlaceHolder_UserName')` | Stable CSS (id) | ASP.NET server control id, unlikely to change | No accessible label/role exposed by markup, so `getByLabel`/`getByRole` aren't usable |
| Password field | Enter login password | `page.locator('#ctl00_MedtrackContentPlaceHolder_Password')` | Stable CSS (id) | Same as above | Same as above |
| CAPTCHA input | Manual human verification | `page.getByRole('textbox', { name: 'Captcha Input' })` | Role + accessible name | Has a real accessible name, safe to locate (never auto-fill it) | Must remain a manual, human-only step |
| Submit button | Submit login form | `page.locator('#ctl00_MedtrackContentPlaceHolder_bLogin')` | Stable CSS (id) | Server control id | Disabled until CAPTCHA is filled |

### Search Employees Page

URL: `https://gocare.msbedrock.com/Employee/SearchEmployee.aspx`
Title: MedFit - Search Employee
Heading: "Search Employees"
Navigation Path: Login → Dashboard/landing → Search Employees (default landing page after login)

Important Elements:

| Element | Purpose | Recommended Locator | Locator Type | Stability | Risk |
|---|---|---|---|---|---|
| Last Name | Search filter | `#ctl00_MedtrackContentPlaceHolder_txtLastName` | CSS (id) | Server control id | No label association in markup |
| First Name | Search filter | `#ctl00_MedtrackContentPlaceHolder_txtFirstName` | CSS (id) | Server control id | Same |
| Status | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlStatus` | CSS (id) | Server control id | Same |
| Employee/Family GIN | Search filter | `#ctl00_MedtrackContentPlaceHolder_txtGinNumber` | CSS (id) | Server control id | Same |
| Date Of Birth | Search filter | `#ctl00_MedtrackContentPlaceHolder_calDateOfBirth_txtDate` | CSS (id) | Server control id | Same |
| Company | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlCompany` | CSS (id) | Server control id | Same |
| Category | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlCategory` | CSS (id) | Server control id | Same |
| Fitness Status | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlFitnessStatus` | CSS (id) | Server control id | Same |
| Basic/Advanced Search toggle | Switch search mode | `page.getByRole('link', { name: 'Advanced Search' })` | Role + name | Real link text, safe | Client-side JS toggle (`javascript:` href) |
| Search / Reset | Run/clear search (read-only) | `page.getByRole('button', { name: 'Search' })` | Role + name | Stable | Not clicked during discovery |
| Log out | End session | `#ctl00_loginView_btnLogout` | CSS (id) | Stable | Not clicked — would end the authenticated session |

### Medical Exam Expirations Page

URL: `https://gocare.msbedrock.com/Employee/MedicalExamExpirations.aspx`
Title: MedFit - Medical Exam Expirations
Heading: "Medical Exam Expirations"
Navigation Path: Left menu → Medical Exam Expirations

Important Elements:

| Element | Purpose | Recommended Locator | Locator Type | Stability | Risk |
|---|---|---|---|---|---|
| Company (required) | Report filter | `#ctl00_MedtrackContentPlaceHolder_ddlCompany` | CSS (id) | Server control id | Marked mandatory (`*`) |
| Expiration period | Report filter | `#ctl00_MedtrackContentPlaceHolder_ddlExpirationPeriod` | CSS (id) | Server control id | — |
| Status (required) | Report filter | `#ctl00_MedtrackContentPlaceHolder_ddlStatus` | CSS (id) | Server control id | Marked mandatory (`*`) |
| Search / Export / Reset / Cancel buttons | Run report / export (not exercised) | `#ctl00_MedtrackContentPlaceHolder_btnSearch`, `#...btnExport2`, `#...btnReset`, `#...btnCancel` | CSS (id) | Server control ids | **Export button exists — treat as potentially data-exporting; not clicked** |

### Search Team Members Page

URL: `https://gocare.msbedrock.com/UserManagement/SearchUsers.aspx`
Title: MedFit - Search User
Heading: "Search Team Members"
Navigation Path: Left menu → Search Team Members

Important Elements:

| Element | Purpose | Recommended Locator | Locator Type | Stability | Risk |
|---|---|---|---|---|---|
| User Role | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlUserRole` | CSS (id) | Server control id | — |
| Account Status | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlAccountStatus` | CSS (id) | Server control id | — |
| Last Name / First Name | Search filter | `#...txtLastName` / `#...txtFirstName` | CSS (id) | Server control id | Same ids reused as on other search pages — scope within page context |
| User Name | Search filter | `#ctl00_MedtrackContentPlaceHolder_txtUserName` | CSS (id) | Server control id | — |
| Employee GIN | Search filter | `#ctl00_MedtrackContentPlaceHolder_txtEmpID` | CSS (id) | Server control id | — |
| E-mail Address | Search filter | `#ctl00_MedtrackContentPlaceHolder_txtEmail` | CSS (id) | Server control id | — |
| Company | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlCompany` | CSS (id) | Server control id | — |
| Locked | Search filter (dropdown) | `#ctl00_MedtrackContentPlaceHolder_ddlLocked` | CSS (id) | Server control id | — |
| Search / Reset | Run/clear search (read-only) | `#ctl00_MedtrackContentPlaceHolder_btnSearch` / `#...btnReset` | CSS (id) | Server control id | Not clicked during discovery |

> Note: this application is classic ASP.NET Web Forms with table-based layout. Form fields generally lack `<label for>` associations or `aria-label`s, so `getByRole`/`getByLabel` are usually not available for inputs — stable server-control `id`-based CSS selectors are the practical, stable choice here. Buttons/links with real visible text (e.g. "Search", "Advanced Search", "Log out") do support `getByRole`.

## 4. Navigation Map

```
Login
  ↓
Search Employees (default landing page)
  ├── Create New Employee            [not explored — creates data]
  ├── Search Team Members
  │     └── Create Team Member       [not explored — creates data]
  ├── Medical Exam Expirations
  ├── Import Data
  │     ├── Import (view activities)
  │     └── Export Quest             [not explored — exports data]
  ├── Reminders and Documents
  │     ├── Generate                 [not explored — generates documents]
  │     └── Download
  ├── Search Reviewed Exams          [not explored this session]
  ├── Export Data                    [not explored — exports data]
  ├── Reports
  │     └── Activity Reports (Medical Exam, Medical History, Reminders/Notifications,
  │           Medical Exam Results, Internal ISOS, and many report sub-pages)
  ├── System Configuration
  │     ├── Company (many admin sub-pages: Area, Job Site, Job Title, MET, etc.)
  │     ├── Exam
  │     └── Medical Data
  ├── Send Welcome Email             [not explored — sends email]
  ├── Drop Box
  │     ├── Download
  │     └── Upload                   [not explored — uploads data]
  ├── Maintenance
  │     ├── Error Logs
  │     ├── Service Management
  │     └── Unlock User              [not explored — modifies account state]
  └── COVID-19 Vaccination
        └── Search COVID-19 Vaccination
```

## 5. Read-Only APIs Observed

| Method | Endpoint | Purpose | Status |
|---|---|---|---|
| GET | `/AJAX/UserManagementUtility.aspx?GetPageToolTip=<pageUrl>` | Fetches contextual help/tooltip text for the current page | 200 (observed via browser resource timing) |

No distinct JSON/REST API layer was observed — this application is server-rendered ASP.NET Web Forms using full-page navigations and `__doPostBack` for most interactions, rather than a separate API. One blocked/failed request was observed (`GET /Miscellaneous/Calendar.aspx`, blocked by the app's own CSP `frame-ancestors 'none'` when framed) — informational only, not something we triggered intentionally and not a mutation.

## 6. Suggested Page Objects

Based only on what was actually discovered:

- `LoginPage` — username/password/captcha/submit, login verification
- `SearchEmployeePage` — search filters + results (landing page after login)
- `MedicalExamExpirationsPage` — report filter form
- `SearchTeamMembersPage` — user search filters + results
- `NavigationMenu` (shared component) — the left-hand main menu, reused across all authenticated pages
- `AuthenticatedHeader` (shared component) — user info banner, "My details", "Change Password", "Log out"

Page Objects are **not** created yet — pending your approval.

## 7. Areas Not Explored

Not explored, because opening/using them could risk state changes or because they were out of scope for this pass:

- Create New Employee, Create Team Member (record creation forms)
- Send Welcome Email (sends a real email)
- Import Data → Export Quest, Export Data, Drop Box → Upload (data export/upload)
- Reminders and Documents → Generate (document/reminder generation)
- Reports → the full Activity Reports sub-tree (dozens of report links — not enumerated to avoid an unnecessary deep dump)
- System Configuration → the full Company/Exam/Medical Data admin sub-tree (many admin maintenance pages)
- Maintenance → Unlock User (modifies account lock state)
- Search Reviewed Exams, COVID-19 Vaccination search (not opened this session — likely safe read-only searches, good candidates for a follow-up pass)
- "My details" and "Change Password" pages (not opened, to avoid any risk near account/credential-modifying flows)

## 8. Recommended Automation Candidates

Good first automation candidates, in order of value/safety:

1. **Login flow** — happy-path login verification (with a real CAPTCHA-handling strategy to be agreed, since it cannot be automated per policy).
2. **Search Employees** — enter filter criteria, verify results grid/empty-state behavior (pure read-only).
3. **Search Team Members** — same pattern as above, read-only.
4. **Medical Exam Expirations** — filter + verify report renders (read-only, avoid clicking Export).
5. Once approved, extend to **Search Reviewed Exams** and **COVID-19 Vaccination search** after a quick follow-up discovery pass.
