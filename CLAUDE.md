# CLAUDE.md

Guidance for Claude Code when working in this repo.

## Project

John Kenneth L. Juralbal's personal portfolio: a one-page site with a case
study for each project, built with Next.js (App Router), TypeScript and
Tailwind CSS, deployed on Vercel. Two phases:

- **Phase 1 (specs 01–10):** public site, projects stored as Markdown files
  in `content/projects/`.
- **Phase 2 (spec 11):** private `/admin` page backed by Supabase, started
  only after Phase 1 is live.

The specs in `docs/reference_md/00` through `11` are the source of truth for
scope, content and the "Done when" checklists — read the current spec before
building it. Don't copy its content into this file; it will drift.

`docs/mockup-reference.md` has pixel-exact values (radii, paddings, font
sizes per breakpoint) pulled from the user's Portfolio Mockups design
canvas — read it before building any section's visual detail. Where it
and a spec file disagree on something the spec only described loosely,
the mockup reference wins.

## Working mode

`00-overview.md`'s ground rule #1 says the user writes the code and Claude
only tutors. **That rule is overridden for this project**: Claude writes the
code. The rest of the ground rules in `00-overview.md` still apply (one spec
file at a time, commit after every finished step, check on a phone, no real
data).

- Build **one spec at a time, in order**. Stop at the end of each spec,
  summarize what was built and why, and call out any "Done when" items only
  the user can verify (a phone check, a photo, an account signup). Don't
  start the next spec until the user says to continue.
- Comments in the code explain **why**, not what: a non-obvious choice, a
  trade-off, or a rule from the spec. They don't narrate line-by-line what
  the code already says. JSON files can't hold comments — put their reasons
  in the build notes instead.
- After each spec, add a section to `docs/build-notes.md`: what was built,
  the decisions and why, short answers to the spec's "Interview questions"
  section, and anything left open.
- Commit after each finished step with a conventional message (`feat: …`,
  `fix: …`, `chore: …`). Push only when the user asks.

## Commands

```
npm run dev           # local dev server
npm run build          # production build
npm run lint            # ESLint
npm run format          # Prettier, writes
npm run format:check    # Prettier, check only
```

## Architecture rules

- **Server Components by default.** `"use client"` only for the small parts
  that need state or browser events (theme toggle, mobile menu). Reading
  files or env vars only happens in Server Components.
- **One data access point.** Every public page/component reads project
  data only through `getProjects()` and `getProjectBySlug()` in
  `src/lib/projects.ts` (Supabase-backed since spec 11; `content/
  projects/*.md` is unused, kept only as the original seed content).
  `getAllProjectsAdmin()`/`getProjectByIdAdmin()` in that same file are
  the admin-only equivalents (no `published` filter) — nothing outside
  this file queries the `projects` table directly.
- The `Project` type lives in `src/types/project.ts`. Skills data lives in
  `src/data/skills.ts`, grouped and rendered with `.map()`, never hand-written
  per tag.
- Check Next.js API shapes against the installed version before using them
  (for example, whether `params`/`searchParams` are plain objects or
  Promises can change between versions).
- **One canonical site URL.** `metadataBase`, `sitemap.ts` and `robots.ts`
  all read `siteUrl` from `src/lib/site.ts`, not a hardcoded string each.
  It falls back through `SITE_URL` → Vercel's own
  `VERCEL_PROJECT_PRODUCTION_URL` → `localhost:3000`. Spec 10: once a
  custom domain exists, set `SITE_URL` in Vercel's env settings instead
  of editing this file.

## Design rules

- **Mobile first.** Unprefixed classes target a 390px phone; add `md:`
  (768px+) and `lg:` (1024px+) only for what changes on bigger screens.
- **Colors only from theme tokens** — `bg`, `surface`, `border`, `text`,
  `muted`, `accent`, `on-accent`, `accent-strong`, `chip`/`chip-text`,
  `band`, `ring`, `pill-text`, `callout`, `band-ink`/`band-muted`/
  `band-border`, `danger`/`danger-bg`/`danger-border`/`on-danger`,
  `shot`/`draft`/`switch-off`/`scrim` — defined once in `globals.css`
  for light and dark. No hex codes typed into a component; values are
  in `docs/reference_md/00-overview.md` and (for everything after
  `band-border`, which isn't in that spec table — including the whole
  admin area) `docs/mockup-reference.md`.
- One accent blue, no other hues. Space Grotesk for headings, Inter for
  body text, both loaded via `next/font`.
- Radii: `rounded-[10px]` for buttons/inputs, `rounded-2xl` for cards,
  `rounded-md` for tags. Every tap target is at least 44px.
- Content width `max-w-[1120px]` with `px-5 md:px-6`. Section padding
  `py-11 md:py-[88px]`.

## Content and privacy

- Copy (bio, case studies) comes from the user's *Portfolio Content* doc,
  which is not in this repo. Never invent bio or case-study text — ask for
  it instead of guessing.
- No real payroll or customer data in screenshots or text. No phone number
  anywhere on the public site. The facts strip only shows real, current
  numbers.
- Avoid typing animations, rotating titles, particle backgrounds, skill
  bars/percentages, and words like "passionate" or "expert" — the specs
  call these out explicitly.

## Phase 2 guardrails (spec 11)

- Don't start the admin page until the Phase 1 site is live (spec 10 done).
- `service_role` Supabase key never ships to the browser or client code.
  Secrets live in `.env.local` (gitignored) and in Vercel's env settings.
- Three layers of protection, every time: middleware redirect, a signed-in
  check inside each Server Action, and Row Level Security in the database.
