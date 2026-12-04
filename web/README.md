# CareerOS web app

Next.js (App Router, TypeScript, Tailwind CSS v4) front end for CareerOS.

## Run it

From this folder:

```powershell
npm.cmd install   # only needed once
npm.cmd run dev
```

Then open <http://localhost:3000>.

> On Windows PowerShell, use `npm.cmd` rather than `npm` — the `npm.ps1`
> shim is blocked by the default execution policy.

## Routes

| Route | Status |
| --- | --- |
| `/` | Landing page (static) |
| `/register` | Registration screen — validated UI prototype, no account is created |
| `/privacy`, `/terms` | Honest placeholder documents |
| `/api/register` | Placeholder endpoint: validates the email, then returns **501** |

## What is real

- Responsive layout, navigation, anchors, focus states, keyboard order
- Client-side registration validation with inline errors and an error summary
- Show/hide passwords, disabled submit while a request is in flight
- A real request to `/api/register` that honestly reports “not implemented”

## What is not built

Accounts, sessions, password storage, a database, recommendations, skill
gaps, roadmaps and the dashboard. See the repository root
`docs/BUILD_PLAN.md` and `docs/DECISIONS.md` (D6 keeps the MVP in demo mode).

Passwords are never sent, stored or logged by this app.

## Checks

```powershell
npm.cmd run lint
npm.cmd run build
```
