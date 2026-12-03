# John Kenneth L. Juralbal — Portfolio

Personal portfolio of John Kenneth L. Juralbal, built with Next.js,
TypeScript and Tailwind CSS.

**Live:** not deployed yet — see [Deploy](#deploy) below.

![Home page screenshot](docs/screenshots/home.png)

## Tech stack

- [Next.js](https://nextjs.org) (App Router, Cache Components)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) v4
- [react-markdown](https://github.com/remarkjs/react-markdown) for case study content
- [Zod](https://zod.dev) for validating project frontmatter at build time
- Deployed on [Vercel](https://vercel.com)

## Features

- Markdown-based projects — each one is a single file, no database
- Dynamic case study pages generated from that Markdown
- Responsive design, built mobile-first
- Accessibility work: keyboard navigation, visible focus states, a skip
  link, 44px tap targets, WCAG-checked color contrast in both themes
- Lighthouse: 100 Accessibility / 100 Best Practices / 100 SEO, and
  Performance in the low-to-mid 90s, checked locally against a
  production build (see `docs/build-notes.md` spec 09 — the live-site
  numbers will replace these once deployed)

## How projects are added

Each project is one Markdown file in `content/projects/`, with
frontmatter for its title, summary, stack, status, dates and optional
links, and the case study itself as the Markdown body. See
`content/projects/wooden-bizarre.md` for a real example, or
`src/types/project.ts` for the full shape. `src/lib/projects.ts` is the
only place that reads this folder — every page goes through its
`getProjects()`/`getProjectBySlug()` functions, so adding a new project
is just adding a new file; no code changes needed.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Planned

A private `/admin` page (Phase 2) for managing projects without editing
Markdown files directly, backed by Supabase.

## Deploy

Hosted on [Vercel](https://vercel.com)'s free Hobby plan, connected
directly to this repo. Once imported, every push to `main` redeploys
automatically; other branches get their own preview link.
