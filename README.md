# AbleSpace — Task Management System (Technical Assessment)

> Full Stack Developer (Fresher) — Technical Assessment submission.

**Live URL:** TBD
**Figma reference:** https://www.figma.com/design/obONCFmoTFN27V5H9PHS2X/Assessment-Task

## Monorepo structure

```
apps/
  web/   Next.js (App Router) + TypeScript + Tailwind CSS — frontend
  api/   NestJS + TypeScript + Prisma — backend
```

## Tech stack

- Frontend: Next.js (App Router), Tailwind CSS, TypeScript
- Backend: NestJS, TypeScript
- Database: PostgreSQL via Prisma
- Deployment: Vercel (web), Render (api), Neon/Supabase (Postgres)

## Getting started

Setup instructions will be added as each app is scaffolded.

## Deviations from Figma design

- **Auth is guest-only.** The Figma login screen shows both "Login with Google" and a guest
  option; only "Continue as Guest" is functional. The Google button is rendered disabled as a
  visual stub — implementing real OAuth was out of scope for this assessment. Guest sessions are
  ephemeral (a new random identity + JWT per login, nothing persisted in the `User` table), so
  there's no real login/logout-and-return-to-the-same-account flow.
- **Profile fields don't persist.** Because guest identities aren't stored server-side, the Full
  name / Title / Username inputs on the Settings → Profile page are local component state only —
  they reset on refresh. Avatar initials and display name come from the guest session's random
  name.
- **Task "Members" is read-only; "Reporter" is a placeholder.** There's no persisted user
  directory to pick assignees/reporters from, so the task detail sidebar shows the current
  assignee (if any) but has no UI to reassign, and "Reporter" always renders "Unassigned".
- **"Teams" is a free-text field**, not a real Team entity/relation — it's a plain string column
  on `Task`, saved on blur, rather than a multi-select tied to a Teams table.
- **Settings search box is decorative** (not wired to any real filtering) — included for visual
  parity with the Figma nav, no functional requirement was specified for it.
- **Responsive breakpoints are an addition, not a deviation from spec** — the Figma file is a
  desktop-only design; mobile/tablet layouts (collapsible sidebar drawer, stacked task detail
  panel, horizontally-scrolling board) were implemented as a reasonable extension since the app is
  a web app that should be usable on smaller screens.
- **Six accent colors instead of one** — the Figma design implies a single accent hue; the theme
  system was built to support switching between six preset accents (Amber/Blue/Pink/Rose/
  Emerald/Black) plus light/dark mode, since the Settings screen calls for a "Color" section.

## Part 2 — Product Understanding

See `docs/part-2-product-understanding.md` (added later in the submission).
