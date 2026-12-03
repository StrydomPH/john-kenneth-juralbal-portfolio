# 05 · Case Study Pages

**Goal:** A page for each project at `/projects/[slug]` that tells its full story: problem, features, a hard problem you solved, what you learned, and screenshots.

---

## Requirements

**Route**
- `src/app/projects/[slug]/page.tsx`, a **dynamic route**.
- Uses `getProjectBySlug()`. If it returns `null`, call Next.js's `notFound()` to show a 404 page.
- Uses `generateStaticParams()` with `getProjects()` so each case study is built ahead of time.

**Layout (match the mockup's case study page)**
- One readable column, `max-w-[800px]`, the same on every screen size. Only the font sizes grow on desktop.
- Same header as the home page.

**Top of the page**
- A "← Back to projects" link to `/#projects`, at least 44 px tall.
- Title (`<h1>`, about 32 px on phones), then the summary in `muted` text.
- A **details box** in the `surface` color: Role, Stack, Status and Started, as small uppercase labels with values under them. It's two columns on phones and four on desktop.
- A full-width accent button, "Watch the demo video", when `demoVideoUrl` exists.
- The cover image at 16:9 with rounded corners.

**Sections**
- The Markdown body: The problem, What it does, A hard problem I solved, What I learned.
- Give "A hard problem I solved" a light blue callout box (rounded, with a border). It's the section interviewers care about most, so it should stand out.

**Bottom of the page**
- A **Next project** card linking to the next project by `order` (wrap around to the first after the last). It shows a small "Next project" label and the project's title with an arrow.
- A "← Back to all projects" link.

**Body**
- Render the Markdown `body` as HTML. Use **react-markdown** (simplest) or Next.js's MDX support.
- Style the Markdown output (headings, lists, paragraphs). The Tailwind **Typography** plugin (`prose` classes) does most of this for you.

**Screenshots**
- Show `images` in a simple grid, each with its caption under it.
- Clicking an image to enlarge it is optional. Skip it unless everything else is done.

**Demo video**
- Link to the unlisted YouTube video, or embed it. If you embed, use `loading="lazy"` so it doesn't slow the page.

**Per-page title**
- Each case study sets its own browser title and description with `generateMetadata()`, for example "University of Rizal System Payroll System · John Kenneth Juralbal".

---

## Screenshot rules

- **Payroll:** dummy data only. No real names, salaries or employee IDs.
- **Wooden Bizarre:** no customer or client details. The owner has agreed to screenshots.
- Save as `.png` or `.webp`, about 1600 px wide. Use `next/image` so they're resized for each screen.
- Every image needs `alt` text describing what it shows, for example "Payroll computation results for one employee with late deductions."

---

## Learn first

- Dynamic routes, `params`, and `generateStaticParams()`.
- `notFound()` and how to make a custom `not-found.tsx` page.
- `generateMetadata()` for per-page titles.

---

## Done when

- [ ] `/projects/urs-payroll` and `/projects/wooden-bizarre` both load.
- [ ] `/projects/anything-else` shows your 404 page.
- [ ] Headings and lists in the case study are styled, not plain text.
- [ ] Screenshots load sharp on a laptop and fast on a phone.
- [ ] The browser tab shows the project's own title.
- [ ] The Next project card goes to the right page, and wraps around from the last project to the first.
- [ ] The page looks right in both light and dark mode.

---

## Interview questions to be ready for

- "How do your case study pages get created?" (One dynamic route, data from `getProjectBySlug()`, pages pre-built with `generateStaticParams()`.)
- "What happens if someone visits a project that doesn't exist?"
