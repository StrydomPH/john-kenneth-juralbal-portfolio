# Portfolio Build Plan: Overview

**Owner:** John Kenneth L. Juralbal
**Goal:** A fast, simple, one-page portfolio with a case study page for each project, live within about three weeks at 2 hours a day. A private admin page for adding projects comes after the site is live.

---

## Ground rules

1. **You write the code.** Use Claude as a tutor: ask it to explain a concept, give a hint, or review code you wrote. Don't ask it to write a feature for you. Every line of this site will come up in interviews.
2. **Build one spec file at a time, in order.** Don't start the next file until the current file's "Done when" checklist is all ticked.
3. **Commit after every finished step**, with a clear message such as `feat: add hero section`.
4. **Check it on your phone** at the end of every file, not just at the end of the project.
5. **No real data.** Payroll screenshots use dummy employees and salaries. Wooden Bizarre screenshots show no customer details.

---

## Stack

| Part | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router, latest stable) | In your "Currently Learning" line, and common in job posts |
| Language | TypeScript | Same reason; catches mistakes before they reach the browser |
| Styling | Tailwind CSS | Same reason; fast to build consistent layouts |
| Content (Phase 1) | Markdown files in the repo | Adding a project = adding one file |
| Content (Phase 2) | Supabase (PostgreSQL) | Uses your PostgreSQL skills; free tier; built-in login |
| Hosting | Vercel (free Hobby plan) | Made by the Next.js team; also runs the admin page in Phase 2 |

**Why Vercel instead of Cloudflare Pages:** the admin page needs a server to check your login and save projects. Cloudflare Pages' simple static hosting can't do that, so you'd have to move hosts in Phase 2. Starting on Vercel avoids the move. (Cloudflare can run full Next.js through its Workers platform, but setup is harder. Leave that for later if you're curious.)

---

## Design reference

Your design is the **Portfolio Mockups** canvas in Claude. Keep it open while you build: match its layout, spacing and colors, but write the code yourself. It has the home page and payroll case study on a phone (light and dark) and the home page on desktop (light and dark).

**Three design rules for every file:**

1. **Mobile first.** Style for a 390 px phone first, with no prefix. Add `md:` (768 px and up) and `lg:` (1024 px and up) classes only for what changes on bigger screens.
2. **Light and dark mode.** Every color comes from a theme token (below), never a hex code typed into a component. Dark mode uses Tailwind's `dark:` variant, switched by a toggle in the header.
3. **White and shades of blue.** One accent blue for buttons and links. No other hues.

**Fonts:** Space Grotesk for headings, Inter for everything else (both through `next/font`).

**Color tokens**

| Token | Used for | Light | Dark |
|---|---|---|---|
| `bg` | Page background, cards | `#ffffff` | `#0a1628` |
| `surface` | Panels, stats card, project section | `#f2f7ff` | `#0f2038` |
| `border` | Borders, dividers | `#d6e4f5` | `#1f3758` |
| `text` | Headings, main text | `#0b1b33` | `#e7eefa` |
| `muted` | Body text, labels | `#475b78` | `#a3b6d1` |
| `accent` | Buttons, links | `#1d4ed8` | `#60a5fa` |
| `on-accent` | Text on accent buttons | `#ffffff` | `#071225` |
| `accent-strong` | Stat numbers | `#1e3a8a` | `#93c5fd` |
| `chip` / `chip-text` | Tech tags | `#e1edff` / `#1e3a8a` | `#15305a` / `#cfe1ff` |
| `band` | Contact section and footer | `#0b2a5b` | `#0e2b57` |

**Shapes:** buttons and inputs `rounded-[10px]`, cards `rounded-2xl` (16 px), tags `rounded-md`. Every button and link is at least 44 px tall on phones.

---

## The two phases

**Phase 1: Public portfolio (files 01–10).** Get this live first so you can put the link on your resume and start applying. Projects live as Markdown files in `content/projects/`. To add a project, you add a file and push to GitHub, and Vercel redeploys on its own.

**Phase 2: Admin page (file 11).** A private `/admin` area only you can sign in to, for adding and editing projects in the browser. Projects move from Markdown files into a Supabase database.

Phase 1 is designed so Phase 2 is a small change: every page gets projects through **one function** (`getProjects()` and `getProjectBySlug()` in `src/lib/projects.ts`). In Phase 2 you change only the inside of that file, and no page needs to change.

---

## Build order

| File | Feature | Rough time |
|---|---|---|
| 01 | Project setup | 1 day |
| 02 | Theme, layout, navigation and footer | 2–3 days |
| 03 | Hero section and facts strip | 1–2 days |
| 04 | Project data and the projects section | 2–3 days |
| 05 | Case study pages | 2–3 days |
| 06 | About section | 1 day |
| 07 | Skills section | 1 day |
| 08 | Contact section | 1 day |
| 09 | SEO, accessibility and performance | 1–2 days |
| 10 | Deployment and README | 1 day |
| 11 | Admin page (Phase 2) | 2–3 weeks |

After file 10, add the portfolio link to your resume header and LinkedIn.

---

## Planned folder structure

```
portfolio/
├── content/
│   └── projects/
│       ├── urs-payroll.md
│       └── wooden-bizarre.md
├── public/
│   ├── images/projects/      ← screenshots
│   └── resume.pdf            ← no-photo resume
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx           ← the one-page home
│   │   └── projects/[slug]/page.tsx  ← case study pages
│   ├── components/            ← Header, Hero, ProjectCard, ...
│   ├── lib/
│   │   └── projects.ts        ← getProjects(), getProjectBySlug()
│   └── types/
│       └── project.ts         ← the Project type
└── README.md
```

This is a guide, not a rule. If you have a reason to organize it differently, you should be able to explain the reason.

---

## Where the words come from

All text (bio, case studies) is in your **Portfolio Content** doc. Copy from there; don't rewrite it inside the code. If you change wording, change the doc too, so your resume, LinkedIn and portfolio stay consistent.
