# John Kenneth L. Juralbal — Portfolio

Personal portfolio of John Kenneth L. Juralbal, built with Next.js,
TypeScript and Tailwind CSS.

**Live:** [john-kenneth-juralbal-portfolio.vercel.app](https://john-kenneth-juralbal-portfolio.vercel.app)

![Home page screenshot](docs/screenshots/home.png)

## Tech stack

- [Next.js](https://nextjs.org) (App Router, Cache Components)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) v4
- [Supabase](https://supabase.com) (Postgres, Auth, Storage) for projects and the admin area
- [react-markdown](https://github.com/remarkjs/react-markdown) for case study content
- [Zod](https://zod.dev) for validating form/database data
- Deployed on [Vercel](https://vercel.com)

## Features

- A private `/admin` area to add, edit, hide, reorder and delete
  projects, with screenshot uploads — see "Admin area" below
- Dynamic case study pages
- Responsive design, built mobile-first
- Accessibility work: keyboard navigation, visible focus states, a skip
  link, 44px tap targets, WCAG-checked color contrast in both themes
- Lighthouse on the live site (mobile, light and dark): 100
  Accessibility / 100 Best Practices / 100 SEO, 93–97 Performance, on
  both the home page and a case study page

## How projects are added

Projects live in a Supabase Postgres table, managed through the
`/admin` area below — not as files in this repo. (Phase 1 originally
read them from Markdown files in `content/projects/`; those files are
kept only as the original seed content and are no longer read by the
app.) `src/lib/projects.ts` is still the one place any page reads
project data from, through `getProjects()`/`getProjectBySlug()` (public,
published projects only) — Phase 2 only changed what's inside that
file, not how any page calls it.

## Admin area

`/admin` is a private area for adding, editing, publishing/hiding,
reordering and deleting projects, including uploading screenshots —
only the site owner can sign in. Three independent layers keep it that
way:

1. **Middleware** (`src/middleware.ts`) redirects a signed-out request
   away from any `/admin` page before it renders.
2. **Every Server Action re-checks the signed-in user itself**
   (`src/app/(admin)/admin/actions.ts`), regardless of what middleware
   already did — a request aimed straight at an action's endpoint
   skips a page's middleware check entirely.
3. **Postgres Row Level Security** refuses a write at the database
   level even if the first two were somehow bypassed. Public sign-ups
   are off; only one account exists.

No secret keys are checked into this repo (searching it for
`service_role` — the one Supabase key that bypasses Row Level
Security — turns up only comments explaining that it's never used
here). The browser-safe keys the app does use live in Vercel's
project environment settings, not in this repo.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll need your
own Supabase project's URL and anon key in `.env.local` — see
`docs/supabase-setup.md`.

## Deploy

Hosted on [Vercel](https://vercel.com)'s free Hobby plan, connected
directly to this repo. Once imported, every push to `main` redeploys
automatically; other branches get their own preview link.
