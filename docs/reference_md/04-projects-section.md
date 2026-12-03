# 04 · Project Data and the Projects Section

**Goal:** Store each project as a Markdown file, read them with one function, and show them as cards on the home page. This is the most important file: Phase 2's admin page depends on getting this structure right.

---

## Part A: The Project type

Create `src/types/project.ts` with a `Project` type. Every project, whether it comes from a Markdown file (Phase 1) or the database (Phase 2), must fit this shape:

| Field | Type | Example | Notes |
|---|---|---|---|
| `slug` | string | `urs-payroll` | Used in the URL: `/projects/urs-payroll` |
| `title` | string | University of Rizal System Payroll System | |
| `summary` | string | One sentence | Shown on the card |
| `role` | string | Backend developer, now sole developer | |
| `stack` | string[] | `["React", "Node.js", "Express", "PostgreSQL"]` | |
| `status` | string | In development | |
| `startDate` | string | `2026-03` | Year and month |
| `liveUrl` | string, optional | `https://woodenbizarre.tech` | |
| `repoUrl` | string, optional | | Both current projects are private, so leave it out |
| `demoVideoUrl` | string, optional | Unlisted YouTube link | |
| `coverImage` | string | `/images/projects/urs-payroll/cover.png` | |
| `images` | `{ src, alt, caption }[]` | | For the case study page |
| `featured` | boolean | `true` | Featured projects show on the home page |
| `order` | number | `1` | Lower numbers show first |
| `body` | string | The case study in Markdown | |

Write this as a TypeScript type yourself. Decide which fields are optional with `?`.

---

## Part B: The Markdown files

Each project is one file in `content/projects/`, with **frontmatter** (the fields above, between `---` lines) and the case study as the body.

```markdown
---
title: "University of Rizal System Payroll System"
summary: "A payroll system that all 10 campuses of the University of Rizal System will use..."
role: "Backend developer on a team, now the sole developer"
stack: ["React", "Node.js", "Express", "PostgreSQL"]
status: "In development"
startDate: "2026-03"
coverImage: "/images/projects/urs-payroll/cover.png"
featured: true
order: 1
---

## The problem

The university's accounting office computes payroll by hand...
```

Create both files, `urs-payroll.md` and `wooden-bizarre.md`, and copy the case study text from your Portfolio Content doc into the body. Leave out the "[bracketed]" placeholders.

---

## Part C: The data functions

Create `src/lib/projects.ts` with two functions. **No page or component may read the files directly**; they all go through these.

- `getProjects()`: returns all projects, sorted by `order`.
- `getProjectBySlug(slug)`: returns one project, or `null` if there's no match.

You'll need:
- Node's `fs` and `path` modules to read the folder. This works because these functions only run on the server.
- The **gray-matter** package to split frontmatter from the body.

Make both functions `async` even though reading files could be synchronous. In Phase 2 they'll read from a database, and keeping them `async` now means no page has to change later.

---

## Part D: The projects section

- The whole section has the `surface` background with a border line above and below, so it stands apart from About and Skills.
- An `<h2>` "Projects" with `id="projects"`.
- A `ProjectCard` component for each featured project, matching the mockup. From top to bottom:
  1. **Cover image** at 16:9, filling the card's width.
  2. **Status line** in small, bold blue text, built from your data, for example "In development · Private repository" or "Live · Sole maintainer".
  3. **Title** (`<h3>`, Space Grotesk, about 21 px).
  4. **Summary** in `muted` text.
  5. **Stack tags** in the `chip` colors.
  6. **Buttons, pinned to the bottom of the card:** "Read case study" as a full-width outline button. When `liveUrl` exists, it shares the row with a "Live site ↗" button, half and half.
- Cards are `bg` colored, with a border and 16 px rounded corners.
- Layout: one column on phones, two side by side from `md:` up. Cards in the same row are the same height, with buttons lined up at the bottom.

---

## Learn first

- TypeScript types and optional fields.
- Reading files in a Server Component, and why you can't do this in a Client Component.
- `async`/`await` (this is also your Stage 1 roadmap topic, so it counts twice).
- How `.map()` renders a list, and why each item needs a `key`.

---

## Done when

- [ ] Both Markdown files exist with correct frontmatter and the case study text.
- [ ] `getProjects()` returns both projects in the right order.
- [ ] Both cards show on the home page with images, titles and tags.
- [ ] Adding a third test Markdown file makes a third card appear without changing any code. Delete it afterwards.
- [ ] A missing required field shows a clear TypeScript or build error, not a broken page.

---

## Interview questions to be ready for

- "How would you add a new project to your portfolio?"
- "Why did you put all data access in one file?" (So the data source can change without touching the pages. That's exactly what Phase 2 does.)
