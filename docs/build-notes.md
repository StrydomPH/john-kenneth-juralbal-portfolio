# Build notes

Running log of what was built, the decisions behind it, and answers to each
spec's "Interview questions" section. One section per spec file in
`docs/reference_md/`.

---

## 01 · Project setup

### What was built

- Scaffolded with `create-next-app@latest` (Next.js **16.5.0**, React 19.3.1):
  TypeScript, ESLint, Tailwind v4, `src/`, App Router, `@/*` import alias,
  npm.
- Stripped the starter page (`src/app/page.tsx`) down to a single `<h1>`,
  removed the Geist font wiring from `src/app/layout.tsx` (spec 02 adds
  Space Grotesk and Inter instead), emptied `globals.css` to just the
  Tailwind import, and deleted the demo SVGs in `public/`.
- Added Prettier (`.prettierrc.json`, `.prettierignore`) with
  `prettier-plugin-tailwindcss`, plus `eslint-config-prettier` wired into
  `eslint.config.mjs` so ESLint and Prettier don't fight over formatting.
  Added `npm run format` / `format:check` scripts.
- Added `.vscode/settings.json` (format-on-save with the Prettier
  extension) and `.vscode/extensions.json` (recommends it) so a fresh
  clone of the repo formats correctly without manual setup.
- Created the empty folders the overview's folder structure calls for —
  `content/projects`, `public/images/projects`, `src/components`,
  `src/lib`, `src/types` — each with a `.gitkeep` placeholder.
- Initialized git at the repo root and made the first commit.

### Decisions and why

- **Scaffolded outside the repo, then moved in.** `create-next-app`
  refuses to scaffold directly into a folder whose name has capital
  letters (npm package names must be lowercase, and it derives the
  package name from the folder name). The repo folder is
  `John-Kenneth-Juralbal-Portfolio`, so the project was generated as
  `portfolio` in a scratch directory and moved into the repo root. The
  package name stays `portfolio`, matching the GitHub repo name the specs
  use (`StrydomPH/portfolio`).
- **No Turbopack flag (`--no-turbopack`).** Keeps the dev server on the
  stable webpack-based toolchain while the project is this new; nothing
  here needs Turbopack's speed yet, and it's one less moving part if
  something looks wrong later.
- **Removed Geist fonts immediately instead of leaving them.** Spec 02 is
  explicit about which two fonts this site uses (Space Grotesk, Inter).
  Leaving the scaffold's default fonts in would mean spec 02 deletes code
  spec 01 just added — cleaner to start spec 02 from a blank slate.
- **`eslint-config-prettier` must load last** in the ESLint config array.
  It works by turning *off* every ESLint rule that overlaps with
  Prettier's formatting opinions (semicolons, quotes, line length, …). If
  a later config in the array re-enabled one of those rules, ESLint and
  Prettier could disagree about the same line again.
- **Markdown is excluded from Prettier** (`.prettierignore`). The spec
  files in `docs/reference_md/` are the user's reference material, not
  generated output — Prettier shouldn't rewrite their formatting on a
  `npm run format`.
- **`.gitkeep` files.** Git tracks files, not folders — an empty folder
  simply isn't recorded. Adding a placeholder file is the standard way to
  keep `content/projects/` etc. present (and visibly intentional) in a
  fresh clone, before any real content exists.
- **Kept `AGENTS.md`.** Next.js 16 generates this file itself (it's
  re-created by `next dev`/`next build`) to flag that an agent's training
  data may predate this Next.js version's APIs. It's not something I
  wrote — it's the project telling future-me (or another AI) to check
  `node_modules/next/dist/docs/` before assuming an API. Worth keeping
  committed.

### Interview questions

**"What's the difference between a Server Component and a Client
Component?"** A Server Component renders on the server and sends only
HTML (plus a small serialized description) to the browser — no JavaScript
for that component ships to the client. It can read files, hit a database,
or use secrets directly, but it can't use browser-only things like
`useState`, `onClick`, or `window`. A Client Component (marked with
`"use client"` at the top of the file) renders in the browser too, so it
*can* hold state and respond to events, but its code and its dependencies
are bundled and sent down the wire. Next's App Router defaults every
component to a Server Component; you opt in to Client Components only
where you need interactivity — which is why this site's header stays a
Server Component while just the theme toggle and mobile menu inside it are
Client Components (spec 02).

**"Why did you choose Next.js over plain React with Vite?"** Vite handles
bundling and dev server speed, but it doesn't give you routing, data
fetching conventions, or server rendering — you'd add React Router and
pick your own rendering/deployment story on top. Next.js's App Router
gives file-based routing for free (a folder *is* a URL), renders pages on
the server for faster first paint and better SEO (recruiters' browsers and
search engines both see real HTML immediately, not a blank div waiting for
JS), and deploys straight to Vercel with zero config. I'd already used
Vite for Wooden Bizarre's frontend, so this was also a deliberate choice
to learn the framework that keeps showing up in job postings.

### Done when (spec 01 checklist)

- [x] `npm run dev` shows a blank page with your name.
- [x] `npm run build` finishes without errors.
- [x] `npm run lint` shows no errors.
- [ ] Prettier formats a file when you save it. *(Needs the Prettier VS
  Code extension installed locally — see the summary in chat.)*
- [x] The code is on GitHub in a public repo:
  [StrydomPH/john-kenneth-juralbal-portfolio](https://github.com/StrydomPH/john-kenneth-juralbal-portfolio)
  (the spec's example repo name was `portfolio`; the npm package name
  stays `portfolio` regardless, since nothing depends on the GitHub repo's
  name).

---

## 02 · Theme, layout, navigation and footer

### What was built

- **Tokens and dark mode** (`src/app/globals.css`): every color from the
  `00-overview.md` table as a CSS variable under `:root` (light) and
  `.dark` (dark), registered with `@theme inline` as real Tailwind colors
  (`bg-bg`, `bg-surface`, `text-muted`, `border-border`, `bg-accent`, …).
  `@custom-variant dark (&:where(.dark, .dark *));` makes `dark:` follow
  that class instead of the device setting.
- **Fonts** (`src/app/layout.tsx`): Space Grotesk and Inter loaded with
  `next/font/google`, exposed as `--font-space-grotesk` / `--font-inter`,
  mapped to `font-display` / `font-sans` tokens. `h1`/`h2`/`h3` default to
  `font-display` in a `@layer base` rule so headings never need to repeat
  the class.
- **Dark mode toggle**: `next-themes`' `ThemeProvider` (`attribute="class"`,
  `defaultTheme="system"`, `enableSystem`), wrapping the app in
  `layout.tsx`. `<html>` has `suppressHydrationWarning`.
- **Header** (`src/components/Header.tsx`, Server Component): logo/name
  link, desktop nav + Resume button + toggle from `md:` up, toggle + menu
  button on phones. Sticky, bottom border.
- **`ThemeToggle`** (`"use client"`): one button, both icons always
  rendered, CSS `dark:` decides which one shows and which `sr-only` label
  is the accessible name — no theme read in JS, no flash.
- **`MobileMenu`** (`"use client"`): hamburger/X button with
  `aria-expanded`/`aria-controls`; its panel (links + Download resume)
  renders through a **React portal** into `#mobile-menu-portal`, a node
  Header places as a direct child of its `flex-wrap` row. Escape closes
  the menu and returns focus to the button.
- **Footer** (`src/components/Footer.tsx`, Server Component): `band`
  background, copyright with auto year, "Back to top ↑".
- **`Container`** and **`src/data/nav.ts`**: the shared content-width
  wrapper and the nav link list, used by both the desktop nav and the
  mobile menu.
- **`src/app/page.tsx`**: four placeholder `<section>` stubs
  (`about`/`projects`/`skills`/`contact`) with `scroll-mt-20`, so the nav
  links have something real to scroll to until specs 04–08 fill them in.

### Decisions and why

- **The portal, not a layout trick.** The first version relied on the
  mobile menu panel having `basis-full` inside a `flex-wrap` row, same
  idea as the spec's "opens below the header, pushing content down."
  Testing it in the browser (Playwright, 390px) showed the panel actually
  rendering squeezed sideways next to the icons instead of wrapping. The
  bug: the panel was nested inside the *inner* icon-only `<div>` next to
  the theme toggle, not the *outer* row — and that inner div has no
  `flex-wrap` of its own, so `basis-full` had nothing to wrap onto.
  Fixed by having Header render an empty `#mobile-menu-portal` div as a
  direct, always-present child of the outer row, and having `MobileMenu`
  render its panel into that node with `createPortal`. This keeps the
  open/closed state in one Client Component while letting the panel live
  wherever the layout actually needs it in the DOM.
- **A lazy `useState` initializer, not `useEffect`, to find that portal
  node.** `#mobile-menu-portal` is static — Header always renders it, open
  or closed — so there's nothing to "synchronize" after the fact. Reading
  it inside a `useEffect` with `setState` passed every lint check except
  one: `react-hooks/set-state-in-effect`, which flags exactly this
  pattern because it causes an avoidable extra render on mount. Reading it
  once via `useState(() => document.getElementById(...))` gets the same
  value during the component's own initial render instead.
- **`next/link`, not `<a>`, for in-app navigation.** `eslint-config-next`
  flags plain `<a>` tags to internal routes (`no-html-link-for-pages`):
  `Link` lets Next.js prefetch the destination and do a client-side
  navigation instead of a full page reload. `/resume.pdf` and `#top`
  stay as plain `<a>` — one is a file download, the other is a same-page
  scroll, neither is "a page" in the sense that rule cares about.
- **The footer's year is wrapped in `"use cache"`.** This Next.js install
  has Cache Components on (`next.config.ts`), which errors on
  `new Date()` in an ordinary Server Component — reading the clock would
  silently make an otherwise-static page dynamic on every request. The
  small cached `CurrentYear()` function computes it once and the default
  cache profile revalidates it every 15 minutes, so the year is still
  correct after a new January 1st with no redeploy needed.
- **No `aria-label` on the theme toggle button.** `aria-label` always wins
  over visible/`sr-only` text content when a browser computes a button's
  accessible name. The spec wants the label to say what the button *will
  do*, and that already has to be CSS-driven (same as the icon swap) to
  avoid a flash — so the two `sr-only` spans, toggled by the same
  `dark:` variant as the icons, *are* the accessible name. Adding a
  static `aria-label` on top would have silently overridden them.
- **Placeholder sections in `page.tsx`.** The spec builds sections 03–08
  one at a time, but the header's nav links need real `id`s to scroll to
  *now* to be testable. Stub `<section>`s with the right `id`s stand in
  until each real section replaces its stub.

### Interview questions

**"How does your dark mode work, and how do you avoid the flash of the
wrong theme?"** Every color in the site is a CSS variable, defined once
under `:root` for light and again under `.dark` for dark — components
only ever reference the token (`bg-surface`), never the hex value, so
flipping the `.dark` class on `<html>` re-themes the whole page with no
JS re-render. `next-themes` is what sets that class: it injects a tiny
inline `<script>` in `<head>` that runs *before* the page paints, reading
`localStorage` (or the OS's `prefers-color-scheme` on a first visit) and
setting the class immediately. Because that happens before React
hydrates, the server-rendered HTML (which has no class, since the server
doesn't know the visitor's preference) would otherwise not match the
browser's DOM by the time React checks — that's what `suppressHydrationWarning`
on `<html>` is for, and it only suppresses the warning for that one
attribute, not errors anywhere else on the page.

**"What does mobile-first mean in your CSS?"** Every class with no
breakpoint prefix (`flex`, `text-lg`, `hidden`) is the default styling and
applies starting at the smallest screen. `md:` and `lg:` prefixed classes
then *override* that default from 768px/1024px up. Writing it this
direction means the phone layout — the one most visitors actually use —
is never an afterthought bolted on with overrides; the desktop layout is.

**"Why is only the menu and the theme button a Client Component?"**
Everything else on the page — the logo link, the nav list, the footer —
is static markup once it's rendered; it never changes in response to a
click or needs `useState`. `Header` and `Footer` stay Server Components
(no JS shipped for them at all) and only the two pieces that genuinely
need browser state and event handlers (`"use client"` on `ThemeToggle` and
`MobileMenu`) are their own small components. That keeps the JavaScript
bundle shipped to the browser as small as the page actually requires.

### Design-reference cross-check

The user shared the actual **Portfolio Mockups** design canvas
(`00-overview.md` refers to it but it isn't readable from inside the
specs). Read it and extracted every pixel-exact value into
`docs/mockup-reference.md`, which now supersedes the written specs for
anything they only described loosely (exact radii, paddings, per-
breakpoint font sizes).

- **Colors matched exactly** — no changes to `globals.css`.
- **Two radius mismatches found and fixed** in the already-built
  `Header.tsx`: the JK logo badge and the desktop "Resume" link were
  `rounded-[10px]` (the written spec's general button radius); the
  mockup draws both at `8px`. Real `<button>`s (theme toggle, menu
  button) correctly stayed at 10px, matching both the mockup's phone
  header and the written spec.
- Also tightened the header row to the mockup's exact `padding: 10px
  20px` / `min-height: 64px` (was an approximate `py-3` with no
  explicit height).

## Spec 03 — Hero section and facts strip

**Built:** `src/components/Hero.tsx` and `src/components/FactsStrip.tsx`,
two small data files (`src/data/facts.ts`, `src/data/links.ts`), two new
color tokens (`ring`, `pill-text`), and wired both into `src/app/page.tsx`
in place of the temporary `<h1>`.

### Decisions and why

- **One grid, not a phone layout and a desktop layout.** `Hero.tsx` is a
  single CSS grid; every piece of content (photo, pill, h1, line, buttons)
  appears once in the JSX, and `md:` classes only move *where* it sits in
  the grid (`col-start`/`row-start`), not duplicate it. That keeps the
  photo as one `<Image>` — so `preload` only has one image to preload —
  and means there's exactly one place to fix a typo in the body line.
  Mixing `col-start-*` with `col-span-*` (or `row-start-*` with
  `row-span-*`) is risky in Tailwind, because both touch the same CSS
  shorthand (`grid-column`/`grid-row`) and one can silently cancel the
  other depending on class order. Used arbitrary values
  (`[grid-column:1/3]`, `md:row-[1/4]`) instead, which set the exact same
  property every time.
- **`preload`, not `priority`.** Next.js 16 deprecated `priority` on
  `next/image` (`node_modules/next/dist/docs/app/api-reference/components/image.md:294`).
  `preload` is its direct replacement for a known above-the-fold image
  like this hero photo.
- **Two tokens the written spec doesn't list, pulled from the mockup:**
  `ring` (the pale circle behind the photo) and `pill-text` (the status
  pill's text/dot — darker than `chip-text` for contrast on the smaller
  pill). Added to `globals.css`, `CLAUDE.md` and `docs/mockup-reference.md`
  so they're not a one-off surprise later.
- **GitHub/LinkedIn buttons bumped to 44px tall.** The mockup draws them
  at ~42px (`11px` padding + line height). Spec 03's own "Done when" list
  requires every button at least 44px, so `min-h-11` wins over the
  drawing — this is exactly the kind of case `CLAUDE.md` means by "the
  mockup reference wins" only where the *spec* was loose; here the spec is
  an explicit hard rule, so the rule wins instead.
- **Location line is phone-only.** The mockup's desktop artboard simply
  doesn't include "Antipolo City, Philippines" next to the pill — not an
  omission on my part, the actual design drops it above `md:`. Flagging it
  here in case that was unintentional on the mockup's side.
- **Facts strip has no `id`/heading** — it reads as part of the hero's
  first screen, not a separate section, matching the spec's "directly
  under the hero" framing. `not-first:border-l` draws the two dividers
  (Tailwind v4.1's `not-*` variant) instead of a conditional class per
  index.
- **No `id="top"` on the hero section.** The footer's "Back to top" link
  (`#top`) with no matching element on the page scrolls to the very top of
  the document, which is what's wanted — giving the hero that id would
  make it scroll to just below the sticky header instead.

### Learn first (spec 03 has no interview questions)

- `next/image` needs `width`/`height` (or `fill`) and `alt`; `sizes` tells
  the browser which of the generated image sizes to actually download at
  each viewport width, so it doesn't fetch a 260px image for a 90px slot.
- `hidden md:inline` / `md:hidden` is how one piece of text becomes two
  without JS — the browser just never requests the hidden one's layout,
  and (per spec 02's notes) `display:none` content isn't read by screen
  readers, so there's no double-announcement.
- Heading order: this page now has exactly one `<h1>` (the hero name).
  Section headings in specs 04-08 will be `<h2>`, keeping the outline
  sequential for screen reader users who navigate by heading.

### Photo added

The user added their photo at `public/profile.png` (not the
`public/images/profile.jpg` path assumed in planning). Updated the
`<Image src>` in `Hero.tsx` to match the real file rather than asking for
it to be moved — one line, no reason to make the user's filesystem fit the
plan instead of the other way around. Verified with Playwright in both
themes: sharp, round, centered on the face via the existing
`object-[50%_30%]` crop, and the `ring` token frames the ID photo's white
background exactly as spec 03 intended ("especially in dark mode").

### Open

- The phone-only location line (noted above) is worth a second look once
  the user can compare against the actual mockup on their own screen.

## Spec 04 — Project data and the Projects section

### Built

- `src/types/project.ts`: the `Project` and `ProjectImage` types.
- `src/lib/projects.ts`: `getProjects()` and `getProjectBySlug()`, the
  one access point for project data, backed by a Zod schema.
- `content/projects/urs-payroll.md` and `wooden-bizarre.md`, with real
  copy from `docs/portfolio-content.md` (added to the repo this spec —
  it's the *Portfolio Content* doc CLAUDE.md's "Content and privacy"
  section points to, previously only a Claude Docs link I couldn't open
  from this CLI session).
- `src/components/ProjectCard.tsx` and `ProjectsSection.tsx`.
- `src/app/page.tsx`: the `projects` placeholder is now `<ProjectsSection />`.

### Decisions and why

- **Sync `fs` inside `async` functions.** Next.js 16's Cache Components
  (on since spec 02) treats `await readFile()` during render as uncached
  data needing `"use cache"` or `<Suspense>`, but synchronous
  `readFileSync`/`readdirSync` are "predictable values" the prerenderer
  handles automatically
  (`node_modules/next/dist/docs/app/getting-started/caching.md:391-447`).
  `getProjects()`/`getProjectBySlug()` stay `async` per the spec (so
  Phase 2's database calls don't change the signature), but read files
  synchronously inside. This is also why a new `.md` file shows up in
  dev without a restart — verified by temporarily adding a third file
  and seeing a third card appear, then deleting it.
- **Zod, not just TypeScript, validates frontmatter.** `gray-matter`
  returns untyped data, so a missing field would otherwise only surface
  as `undefined` reaching a component. The schema is pinned to the
  `Project` type with `satisfies z.ZodType<...>`, so they can't drift
  apart. A bad file now fails `next build` naming the file and field
  (verified by temporarily removing `role` from `urs-payroll.md` — the
  build failed with `content/projects/urs-payroll.md: ✖ Invalid input:
  expected string, received undefined → at role`, not a runtime crash).
  Zod was already planned for spec 11's admin form, so this doesn't add
  a new dependency later.
- **Added an optional `statusNote` field**, not in the spec's table.
  The mockup's status line has two halves ("In development · Private
  repository") and the second half isn't derivable from `status`,
  `liveUrl` or anything else — both current projects are private repos
  regardless of status. `ProjectCard` joins `status` and `statusNote`
  with " · " when it's set.
- **`coverImage` is optional.** No cover screenshots exist yet. Until
  one is set, the card shows a plain `bg-chip` box instead of a broken
  `<Image>` — close to the mockup's own placeholder color.
- **Summary text:** the spec has one `summary` field for both the card
  and the case study page, but the source material has two different
  sentences per project. For payroll, used the case-study version
  ("A payroll system that all 10 campuses... will use...") — confirmed
  with the user, and it matches the spec's own example in
  04-projects-section.md. For Wooden Bizarre, used the card/site-copy
  version ("Runs a woodworking business's projects...") over the case
  study's more generic one-line summary, since it actually says what
  the system does.
- **Wooden Bizarre's stack tags are the app stack only** (React,
  Node.js, PostgreSQL, Nginx — matching the mockup), not the full infra
  list in the content doc (Express, Ubuntu, PM2, Let's Encrypt). The
  card has room for about four tags before wrapping; the fuller stack
  can go in spec 05's case study details box instead.
- **Grid is a fixed `md:grid-cols-2`,** not the mockup's `auto-fit,
  minmax(280px, 1fr)`. 04-projects-section.md states the layout
  directly ("one column on phones, two side by side from `md:` up"),
  which is more specific than the mockup's loose auto-fit, so the
  written spec wins (recorded in `docs/mockup-reference.md`).
- **Status line color:** checked the mockup's `pillText` against the
  spec's "small, bold blue" — `pillText` *is* a blue, just a different
  shade from `accent` for contrast at 13px. Built as `pillText`,
  matching the mockup; no conflict after all (recorded in
  `docs/mockup-reference.md`).
- **`id="projects"` stays on the `<section>`**, matching About/Skills/
  Contact, not on the `<h2>` as the spec's prose suggests — this is how
  the other section stubs already work, and it's what makes the
  `surface`-colored band start exactly at the scroll target.

### Learn first

- TypeScript optional fields (`?`): used throughout `Project` for data
  that doesn't exist yet or won't apply to every project.
- Reading files in a Server Component: `src/lib/projects.ts` never has
  `"use client"`, so `fs` and `path` are safe to import — this would
  fail to build in a Client Component.
- `async`/`await`: both data functions are `async` even though the
  current implementation is synchronous underneath (see above).
- `.map()` with a `key`: `ProjectsSection` keys each card on
  `project.slug` (stable and unique, unlike an array index).

### Interview answers

- **"How would you add a new project to your portfolio?"** Add a new
  `.md` file to `content/projects/` with the right frontmatter and a
  Markdown body. `getProjects()` picks it up automatically — no code
  changes, confirmed by the third-file test above.
- **"Why did you put all data access in one file?"** So the data source
  can change without touching any page or component. Phase 2 replaces
  the inside of `getProjects()`/`getProjectBySlug()` with Supabase
  queries; every caller keeps working unchanged.

### Open

- No cover screenshots yet. Once the user adds dummy-data screenshots at
  `public/images/projects/<slug>/cover.png`, set `coverImage` in that
  project's frontmatter to show them.
- "Read case study" links to `/projects/<slug>`, which 404s until spec
  05 builds that route.
- `docs/portfolio-content.md` is now the copy source of truth in-repo;
  it also has screenshot/demo-video checklist items still unchecked
  (dummy-data payroll screenshots, demo video) that matter once spec 05
  needs them.

## Spec 05 — Case study pages

### Built

- `src/app/projects/[slug]/page.tsx`: the case study route, prerendered
  for both projects via `generateStaticParams()`, with `generateMetadata()`
  setting the tab title/description and `notFound()` for unknown slugs.
- `src/components/CaseStudyBody.tsx`: splits a project's Markdown `body`
  into one `<section>` per `##` heading and renders each with
  **react-markdown**, so "A hard problem I solved" can get its own
  callout box.
- `src/app/not-found.tsx`: a themed 404 (shared header/footer, a "← Back
  to home" link), used for unknown project slugs and any other unmatched
  URL.
- A `callout` color token in `globals.css` (`#e8f1ff` light / `#12284a`
  dark, from the mockup), and an optional `stackDetails` field on
  `Project` for the details box's fuller stack list.

### Decisions and why

- **Role became a short phrase, not the full sentence.** The details box
  is a 4-column grid on desktop (spec: "two columns on phones and four on
  desktop"); a full sentence in one cell would tower over the other
  three. The long sentences the user wrote stay in
  `docs/portfolio-content.md` — only the short phrase is on the site.
  User-approved: payroll uses the mockup's own phrase ("Backend
  developer, now sole developer"); Wooden Bizarre uses "Deployment, now
  sole maintainer."
- **New `stackDetails?: string` field.** The card's 4 stack tags
  (spec 04) and the case study's "Stack" value don't have to be the same
  list. Wooden Bizarre's deployment work (Ubuntu, Nginx, PM2, Let's
  Encrypt) is the point of that case study, so its details box shows the
  full stack from `docs/portfolio-content.md`; payroll has no
  `stackDetails`, so the box falls back to `stack.join(", ")`.
- **Body split into sections by heading text, not by position.** Looking
  for the literal heading `"A hard problem I solved"` (both files use it
  verbatim) is simpler and safer than assuming it's always the third
  section — if a future project's Markdown omits or reorders a section,
  nothing breaks.
- **react-markdown with a `components` map, not the Typography plugin.**
  The mockup's styling (muted paragraphs, `text`-colored bold lead
  phrases, specific gap/line-height) is 4 small component overrides;
  `prose` would need as many overrides to undo its own defaults, plus a
  new dependency.
- **Header stays the full shared header** (nav links + mobile menu), not
  the mockup's logo-and-toggle-only version. The written spec says
  "same header as the home page" — more specific than the mockup here,
  so the spec wins (CLAUDE.md's resolution rule). `nav.ts`'s `/#section`
  hrefs already work from any route.
- **Footer keeps "Built with Next.js"**, not the mockup case study's
  longer "...TypeScript and Tailwind CSS" line. This settles the
  open question from `docs/mockup-reference.md`:
  `docs/portfolio-content.md`'s own Footer line says "Built with
  Next.js," so that's the user's intended copy, treated as the mockup's
  own inconsistency.
- **Screenshots section is omitted entirely when `images` is empty**,
  rather than rendering an empty heading. Neither project has
  screenshots yet.
- **No `Date`/`Date.parse()` for "Started."** `formatStartDate()` splits
  the `"YYYY-MM"` string and looks up a month name in a plain array —
  Cache Components treats real `Date` calls as request-time dynamic data,
  and this avoids the question entirely while keeping the page fully
  static.
- **`generateMetadata` returns a full string**, not a layout title
  template (`"%s · John Kenneth Juralbal"`), because spec 09 — not this
  spec — owns site-wide `<title>` defaults; this keeps the two from
  fighting over the same mechanism later.

### Learn first

- Dynamic routes (`[slug]`) and the `params` Promise: `await params` in
  both `generateStaticParams`'s caller (the page) and `generateMetadata`.
- `generateStaticParams()`: with Cache Components on, this is required
  (an empty array fails the build) — `getProjects()` already guarantees
  at least one entry.
- `notFound()` + `not-found.tsx`: throwing via `notFound()` inside the
  page renders the nearest `not-found.tsx` up the tree; the root one
  here also catches any URL Next.js can't match at all.

### Interview answers

- **"How do your case study pages get created?"** One dynamic route,
  `src/app/projects/[slug]/page.tsx`. It reads the project through
  `getProjectBySlug()` — the same single data-access function spec 04
  built — and `generateStaticParams()` pre-builds a page for every slug
  `getProjects()` returns, so both case studies are static HTML at
  deploy time, not rendered per visit.
- **"What happens if someone visits a project that doesn't exist?"** The
  page calls `notFound()`, which renders `src/app/not-found.tsx` with a
  real 404 status (confirmed on `next start`: `curl` showed
  `HTTP/1.1 404 Not Found` plus a `noindex` meta tag) — not a broken page
  or a silent redirect.

### Open

- No cover screenshots or in-body screenshots yet — same placeholder box
  as the project cards until the user adds dummy-data images and sets
  `coverImage`/`images` in frontmatter.
- Neither project has a `demoVideoUrl` yet, so the "Watch the demo video"
  button is hidden on both pages; it appears automatically once set.
- `docs/portfolio-content.md`'s screenshot/demo-video checklist items are
  still unchecked.
- Real-phone check still needed (every spec's standing "Done when" item).

---

## 06 · About section

### What was built

- `src/data/about.ts`: `bio` string and a `credentials` array (Education,
  Certification), mirroring `facts.ts`'s pattern.
- `src/components/SplitSection.tsx`: the reusable "heading left, content
  right on desktop; heading above content on phones" layout spec 06 asks
  for, so spec 07 (Skills) can reuse it instead of copy-pasting the same
  flex-wrap trick.
- `src/components/About.tsx`: the bio paragraph plus a 2-card grid
  (Education/Certification), built on `SplitSection`.
- Wired `<About />` into `src/app/page.tsx`, replacing its `Placeholder`
  stub.

### Decisions and why

- **Card text follows the written spec, not the mockup's abbreviations.**
  The mockup shortens to "BS Computer Engineering" and "University of
  Rizal System – Antipolo"; `06-about.md` spells out "Bachelor of Science
  in Computer Engineering" and "...Antipolo Campus" and its own "Done
  when" requires matching the content doc exactly — more specific than
  the mockup, so the spec wins (CLAUDE.md's resolution rule).
- **`SplitSection` uses the mockup's flex-wrap trick** (`flex-[1_1_240px]`
  heading, `flex-[999_1_520px]` content) instead of a breakpoint, because
  that's what actually produces "stacks on phones, side by side once
  there's room for both" with no media query — the written spec only
  says "desktop/phone" loosely.
- **`max-w-prose` for the bio paragraph** — Tailwind's 65ch is a direct
  match for the spec's "no wider than about 65 characters per line."
- **Cards grid is `grid-cols-2` from `md:` up**, not the mockup's
  `auto-fit, minmax(240px, 1fr)` — same reasoning as the projects grid
  and case study details box: the written spec states the column count
  directly.
- **Credential label is an `<h3 className="font-sans">`**, overriding
  `globals.css`'s default (h1–h3 are Space Grotesk) so "EDUCATION" /
  "CERTIFICATION" stay Inter like the mockup, while still giving the
  page a real heading for screen readers under "About."
- **Data lives in `about.ts`**, not inline JSX, so copy edits (e.g. a
  finished certification date) don't touch component code — same split
  as `facts.ts`.

### Interview answers

- `06-about.md` has no "Interview questions" section (unlike specs 04/05),
  so there's nothing to answer here.

### Open

- Every claim in the bio/credentials must match the resume — user-only
  check (06-about.md's "Done when").
- Real-phone check still needed (standing item).

---

## 07 · Skills section

### What was built

- `src/data/skills.ts`: `SkillGroup` type (`name`, `items`, `variant`) and
  a `skillGroups` array for the five groups in `07-skills.md`'s table
  (Hardware left out, per the spec).
- `src/components/Skills.tsx`: a `tagStyles` lookup keyed by `variant`
  (`"using"` / `"learning"`), rendered on `SplitSection` with
  `.map()` over groups and items — no tag is hand-written.
- Wired `<Skills />` into `src/app/page.tsx`, replacing its `Placeholder`
  stub; updated the stub's comment since only spec 08 (Contact) is left.

### Decisions and why

- **Tag text follows the written spec's table, not the mockup.** The
  mockup shortens "Linux (Ubuntu) server setup" to "Linux (Ubuntu)";
  `07-skills.md`'s table is explicit and its "Done when" requires
  matching the resume, so the spec's fuller wording wins (same rule
  applied in spec 06 for the About cards).
- **Style comes from `variant` in the data, not a name check** —
  `07-skills.md` says explicitly "The style comes from the group's data,
  not a special case in the markup." `tagStyles.using` /
  `tagStyles.learning` are looked up by key, so nothing in `Skills.tsx`
  branches on `group.name === "Currently Learning"`.
- **`using` = solid `border-border`, transparent background;
  `learning` = dashed `border-accent` with `bg-chip`/`text-pill-text`** —
  matches the mockup's `known`/`learning` style objects token-for-token
  (its `pill` background and `pillText` color are our `chip` and
  `pill-text` tokens).
- **Tags are `rounded-md` (6px), not the mockup's 8px** — `00-overview.md`
  and `CLAUDE.md` state "rounded-md for tags" directly (more specific
  than the mockup here), and it matches the project-card stack tags
  already built in spec 04.
- **Each group's items are a `<ul>`/`<li>` list**, not bare `<span>`s, so
  a screen reader announces "list, N items" per group — a small
  accessibility win with no visual change.
- **Group label is `<h3 className="font-sans">`**, same reasoning as the
  About cards: stays Inter like the mockup despite `globals.css`'s
  default, while still being a real heading under "Skills."

### Interview answers

- `07-skills.md` has no "Interview questions" section, so there's
  nothing to answer here.

### Open

- All groups must match the resume — user-only check (`07-skills.md`'s
  "Done when").
- Once the site is live, move TypeScript/Next.js/Tailwind CSS out of
  "Currently Learning" in `skills.ts` into the real groups, and update
  the resume/LinkedIn at the same time (`07-skills.md`) — explicitly a
  later, post-launch step, not done now.
- Real-phone check still needed (standing item).

---

## 08 · Contact section

### What was built

- Three new color tokens in `globals.css` — `band-ink`, `band-muted`,
  `band-border` — for the Contact section and footer, which sit on the
  fixed `band` color in both site themes (`08-contact.md`). Added to
  `CLAUDE.md`'s token list too.
- `src/data/links.ts`: renamed its export from `socialLinks` to `links`
  and added `email` and `resume`, so every outbound link on the site
  (Hero and Contact both reuse it) comes from one place instead of two
  files each typing the same URLs.
- `src/components/Contact.tsx`: heading, body line, and a 4-link button
  grid (Email me / LinkedIn / GitHub / Resume) on the `band` background.
- Wired `<Contact />` into `src/app/page.tsx`, replacing its final
  `Placeholder` stub — removed the `Placeholder` function and the now-
  unused `Container` import from `page.tsx` entirely, since specs 09–10
  don't add any more home-page sections.
- **Footer fix found while adding the new tokens:** `Footer.tsx` was
  missing the mockup's `border-top: 1px solid bandBorder` and used a
  flat white copyright line instead of `bandMuted`. Fixed both, same
  spirit as the spec-03 header-radius fix — a mismatch surfaced by work
  already underway in the same area, not a new spec.

### Decisions and why

- **Not built on `SplitSection`.** The mockup stacks heading → body →
  buttons in one column at every width, unlike About/Skills' side-by-side
  split — so Contact is its own small layout, matching
  `08-contact.md`'s requirements and the mockup's `Main.dc.html` markup
  directly.
- **Button grid: `grid-cols-3`/`col-span-3` on phones, `md:grid-cols-4`/
  `md:col-span-1` on desktop** — `08-contact.md` states the phone/desktop
  shapes directly ("one row of three outline buttons" + a full-width
  email button vs. "all four in one row"), matching the mockup's
  `contactCols`/`emailSpan` values exactly.
- **External links (LinkedIn, GitHub) get `target="_blank" rel="noreferrer"`
  plus a `↗` + `sr-only "(opens in a new tab)"` pair** — same pattern
  Hero already uses for its own GitHub/LinkedIn row, now reused instead
  of re-invented. Email (`mailto:`) and Resume (`/resume.pdf`, same tab)
  don't get it, matching Hero's existing Resume link.
- **`min-h-11` on every button** — `08-contact.md`'s "every button is at
  least 44px tall" is a hard requirement; explicit `min-h` makes it true
  regardless of the 15px/17px padding values rounding differently than
  expected.
- **No phone number anywhere** — the spec's main privacy point. Grepped
  `src/` for anything phone-number-shaped: nothing found (the site never
  had one).

### Interview answers

- `08-contact.md` has no "Interview questions" section, so there's
  nothing to answer here.

### Open

- The resume PDF must be the latest, no-photo version — user-only check
  (`08-contact.md`'s "Done when"); the file already in `public/resume.pdf`
  wasn't touched this spec.
- Real-phone check still needed (standing item) — now also covers that
  the button row doesn't feel cramped on a small screen.

---

## 09 · SEO, accessibility and performance

### What was built

**SEO**
- `src/lib/site.ts`: one `siteUrl` (env `SITE_URL` → Vercel's own
  `VERCEL_PROJECT_PRODUCTION_URL` → `localhost:3000`), used by
  `metadataBase`, `sitemap.ts` and `robots.ts` so all three agree.
- `src/app/layout.tsx`: real title ("John Kenneth Juralbal · Web
  Developer"), a description (the Hero line, verbatim), and a root
  `openGraph` object.
- The case study page's `generateMetadata` got its own `title`/
  `description`/`openGraph` per project.
- `src/app/opengraph-image.png` (1200×630) + `.alt.txt`, and
  `src/app/icon.png` (512×512, replacing the default
  `favicon.ico`) — see "Regenerating the OG image/icon" below.
- `src/app/sitemap.ts` (home + every project slug via `getProjects()`)
  and `src/app/robots.ts` (allow all, points at the sitemap).

**Accessibility**
- `globals.css`: a site-wide `:focus-visible` outline (2px solid
  `accent`), overridden to white inside `#contact`/`footer` where accent
  is too dark to see against `band`.
- A "Skip to content" link, first in `<body>`, `sr-only` until focused
  (`layout.tsx`); `<main id="main">` is its target.
- Tap-target fixes: the header logo `Link` and the footer's "Back to
  top" both got `min-h-11` (neither reliably hit 44px before).

**Performance:** already satisfied before this spec — all images are
`next/image`, fonts load through `next/font`, no animation library is
installed, and only `ThemeToggle`/`MobileMenu` are Client Components.
No changes needed.

### Decisions and why

- **`siteUrl` reads Vercel's own env var, not just a hand-set one.**
  `VERCEL_PROJECT_PRODUCTION_URL` is set automatically on every Vercel
  deploy, so `metadataBase` (and therefore the OG image's absolute URL)
  is already correct the moment spec 10 deploys — `SITE_URL` only needs
  setting later, if a custom domain replaces the `*.vercel.app` one.
- **Case study pages repeat the OG image.** A page-level `openGraph`
  object replaces the layout's instead of merging into it — confirmed
  by reading the rendered `<head>`, where `og:image` came back empty
  until `images: "/opengraph-image.png"` was added explicitly to the
  case study's own `openGraph`.
- **OG image and icon were generated in the browser, not with
  `next/og` or an image editor.** Injecting real markup into the running
  dev site and screenshotting it at the exact target size means both
  images use the actual tokens, fonts and copy with zero hex codes typed
  anywhere, and in the OG image's case, the real pill/badge styling
  already built for the Hero/Header. See the recipe below to regenerate
  either one after a copy or token change.
- **Icon is a plain filled square, not rounded like the header badge.**
  A transparent background (to let a rounded shape show "corners") isn't
  reachable through the screenshot tool available this session —
  without it, a rounded icon shows ugly black corners. Browsers and OSes
  already apply their own rounding to favicons/app icons, so a full
  square is the normal, safe choice.
- **Focus ring is `:focus-visible`, not `:focus`** — so clicking with a
  mouse never shows it, only real keyboard/assistive-tech focus, per
  `09-seo-accessibility-performance.md`'s "the focused item is clearly
  outlined" (for keyboard users specifically, not every click).
- **Contrast already passed everywhere text appears**, checked with a
  small WCAG-ratio script in the scratchpad against every token pair
  actually used (`muted`/`chip-text`/`pill-text`/`accent`/`band-muted`/
  white/`band-ink`, on every background that pairs with each, light and
  dark) — every one is ≥6.4:1, well over the spec's 4.5:1. The one ratio
  that does fail (`band-border` on `band`, 2.17:1) is a **decorative
  border**, not text — WCAG's non-text contrast rule (3:1) is a
  different, lower bar than the spec's text-contrast checklist item, and
  that border color is the mockup's own exact value for the Contact
  buttons/footer. Left as is rather than drifting from the approved
  design over a requirement the written spec didn't actually ask for;
  noted here in case Lighthouse on the live site flags it.

### Regenerating the OG image/icon

With `npm run dev` running, open the site in Playwright, resize the
viewport to the target size (1200×630 for the OG image, 512×512 for the
icon), then `browser_evaluate` to replace `document.body.innerHTML` with
markup using the site's real classes (`bg-accent`, `text-on-accent`,
`font-display`, etc. — see `src/app/opengraph-image.png`'s source
markup in this session's transcript for the exact structure), then
`browser_take_screenshot` and move the file into `src/app/`.

### Interview answers

- **"How did you make your site accessible?"** One `<h1>` per page with
  headings in order; every real image has descriptive `alt` text (decor
  placeholders are `aria-hidden`, not `<img>`); every button/link is
  reachable by keyboard with a visible focus ring (white where the
  normal accent ring wouldn't show, on the dark Contact/footer band); a
  skip link for the sticky header's several tab stops; every tap target
  is 44px on phones; the theme toggle's accessible name always says
  what it will do next ("Switch to dark/light mode"), not the current
  state; and every token pair actually used in text passes 4.5:1
  contrast in both themes (checked with a small script, not just eyeballed).
- **"What did Lighthouse flag, and how did you fix it?"** Ran it locally
  against a production build (`npm run build && npm run start`, not
  `next dev`, since dev mode's overhead skews every category): home page
  scored 100/100/100 for Accessibility/Best Practices/SEO and 93 for
  Performance; a case study page scored the same three 100s, with
  Performance landing at 89 on one run and 100 on an immediate re-run
  with no code change in between — this machine's headless Lighthouse
  runs are noisy (the mobile CPU-throttling simulation is sensitive to
  whatever else is running locally), not a real regression. What it
  flagged on Performance was Next.js's own framework JavaScript (unused/
  legacy JS, render-blocking requests, total blocking time) — normal for
  any Next.js app and not something specific to fix in this codebase;
  nothing came back for Accessibility, Best Practices or SEO. The
  authoritative 90+ check is still Lighthouse in Chrome DevTools against
  the **live** site (spec 10), which is the user-only item below.

### Open

- ~~**Lighthouse 90+ on the live site**~~ — done once the site deployed
  (spec 10): `john-kenneth-juralbal-portfolio.vercel.app`, mobile, run
  via the `lighthouse` CLI against the live URL directly (not Chrome
  DevTools, but the same engine/scoring). Home page: 100/100/100/94
  light, 100/100/100/97 dark. Case study (`urs-payroll`): 100/100/100/93
  (light; dark not separately re-run — contrast was already confirmed
  token-by-token in both themes above, and the home page's dark run
  already confirms dark mode itself doesn't hurt any category).
  Accessibility/Best Practices/SEO are a clean 100 everywhere; Performance
  sits in the low-to-high 90s depending on run. Meets the spec's 90+ bar
  on both page types in both themes.
- **Pasting the link in a LinkedIn message shows the preview image and
  title** — needs the live URL, which now exists; still worth doing
  once (sending a test message), but the underlying meta tags were
  fetched directly from the live site and are correct: absolute
  `og:image`/`og:url` resolving to `john-kenneth-juralbal-portfolio.
  vercel.app` with no manual `SITE_URL` set — `src/lib/site.ts`'s
  Vercel-env fallback worked exactly as designed on the first deploy.
- **Approve the meta description and OG image wording** — both reuse
  already-approved copy (the Hero line; name/title/pill from Header and
  Hero), but worth a final look since this is the first time they're
  shown together as a link preview.
- A console-only Next.js dev-mode message ("params accessed outside of
  `<Suspense>`... may prevent the navigation from being instant") shows
  up on the case study route — pre-existing (not introduced this spec),
  doesn't appear in the production build, and isn't part of this spec's
  checklist; left alone.
- Real-phone check still needed (standing item) — now also covers that
  the focus ring and skip link are usable with an external keyboard if
  the user has one to test with.

---

## 10 · Deployment and README

### What was built

- **`README.md`**, replacing create-next-app's default text. Every
  section `10-deployment-and-readme.md` lists: title/one-liner (its
  exact wording), a live-link line (placeholder — see Open below), a
  real screenshot of the home page (`docs/screenshots/home.png`), tech
  stack (read from `package.json`, not guessed), the five Features it
  names (with spec 09's actual local Lighthouse numbers for the last
  one), how projects are added (pointing at
  `content/projects/wooden-bizarre.md` as a real example), run-it-
  locally steps (from `package.json`'s actual scripts), and the Phase 2
  admin page under Planned.
- `docs/screenshots/home.png`: same Playwright-on-the-running-site
  method as spec 09's OG image, at a desktop width, light mode, full
  page.
- No code changes — this spec's checklist is deploy steps and the
  README; nothing in it touches `src/`. Confirmed `next.config.ts` and
  `.gitignore` have no deployment blockers already (no secrets tracked;
  `.env*` and `.vercel` are already ignored).

### Decisions and why

- **The live link is a placeholder, not left blank or guessed.** There's
  no URL until the user actually deploys (step 1 below), and I have no
  Vercel/GitHub account access to do that myself. It reads "Not
  deployed yet — see Deploy below" rather than a fabricated
  `your-project.vercel.app`, so the README never claims something false.
  A one-line edit + commit once the real URL exists is cheap — not worth
  leaving spec 10 open over.
- **Screenshot taken against the dev server, not a production
  `next start`.** Tried production first to avoid Next's dev-only
  floating indicator badge in the shot; hit a stale build/port mismatch
  (an old background process still bound to the scratch port from spec
  09's Lighthouse run, serving a build that didn't match the HTML it
  returned — a leftover from my own verification process, not a site
  bug, confirmed by a clean `npm run build` immediately after). Simpler
  fix: stayed on the known-good dev server and just hid
  `nextjs-portal` (the indicator's custom element) with one injected
  style rule before the screenshot, instead of debugging a throwaway
  server.
- **Lighthouse score in the README uses a range ("low-to-mid 90s"),
  not a single number** — spec 09's own numbers varied run to run on
  this machine (93 then 89 then 100 on the same unchanged page); a
  single precise figure would overstate how exactly that number is
  known locally. The live-site number (spec 09's open item) will
  replace this once it exists.

### Interview answers

- **"How is your portfolio deployed?"** Vercel's free Hobby plan,
  connected directly to the GitHub repo — pushing to `main` triggers a
  build and redeploy with zero server config, and other branches get
  their own preview URL automatically. That's a deliberate contrast
  with Wooden Bizarre, where I set up Nginx, PM2 and Let's Encrypt SSL
  by hand on an Ubuntu VPS and still maintain that server myself. Being
  able to speak to both — a managed platform for a small static-ish
  site, and a hand-run Linux server for one that needs a persistent
  Node process and direct infrastructure control — is the actual answer
  to "why different tools for different projects."

### Deployed

Live at `john-kenneth-juralbal-portfolio.vercel.app` (steps 1–3 of
`10-deployment-and-readme.md`'s numbered list, done by the user via the
Vercel dashboard). Step 4 (renaming to a cleaner `*.vercel.app` name)
was tried and dropped: Vercel no longer offers adding an arbitrary
`*.vercel.app` alias from the Domains tab (that changed since the spec
was written — renaming now has to go through the project's own Settings
→ General → Project Name instead, which the user chose to skip since
the current name is already clear). Step 5 needs nothing — confirmed
every push to `main` redeploys automatically, since that's how this and
every later commit reached the live site.

Updated `README.md`'s live link to the real URL and its Lighthouse line
to the live numbers (see spec 09's "Open," above) once the site existed
to check.

### Open — the rest is the user's own next step, not something I can do

**After it's live** (`10-deployment-and-readme.md`):
- Add the live link to both resumes, next to GitHub/LinkedIn (ask me —
  I can update the Word/PDF files).
- Add it to LinkedIn (Contact info + Featured section).
- Pin the repo on the GitHub profile.
- Send the link to one friend to test on their phone.
- `SITE_URL` in Vercel's env settings is **not needed** — confirmed by
  fetching the live site's own meta tags, which already resolve to the
  correct `john-kenneth-juralbal-portfolio.vercel.app` URL automatically
  (`src/lib/site.ts`'s Vercel-env fallback). Only relevant later, if a
  custom domain replaces this one.

**"Done when"** — all three now checked:
- [x] The site loads at its public address — confirmed (curl + a live
  Lighthouse run against it). A real-phone load is still worth doing as
  part of the standing real-phone-check item, but the public address
  itself works.
- [x] A push to `main` redeploys within minutes — confirmed: this
  commit's predecessor (`b010660`) is what's live right now.
- [x] The README has the live link, a screenshot and run instructions.

---

## 11 · Admin page (Phase 2) — Step 1: database

Phase 1 is live, so `CLAUDE.md`'s Phase 2 guardrail is open. Spec 11 has
six steps; this is only Step 1 (Database) — the user confirmed there's
no Supabase project yet, and `getProjects()`/`getProjectBySlug()` run at
**build time** for static generation, so swapping them to query
Supabase before a real project exists would break `npm run build`
outright with nothing to verify any of it against. Steps 2–6 (data
source swap, lockdown, login, admin screens, Server Actions) wait for
the user to create the project and send back real credentials — same
split as spec 10's "I can't sign up for Vercel for you."

### What was built

- `supabase/schema.sql`: the `projects` table (every `Project` field
  from `src/types/project.ts`, `snake_case`, plus the four columns the
  spec adds — `id`, `published`, `created_at`, `updated_at`), an
  `updated_at` trigger, RLS enabled with two policies, the
  `project-images` Storage bucket and its two policies, and two
  `INSERT`s seeding the table with the two live projects' exact current
  content (copied from `content/projects/*.md`, `published = true` for
  both — matching their current live visibility).
- `docs/supabase-setup.md`: the exact dashboard steps — create the
  project, run `schema.sql` in the SQL Editor, create the one admin
  user (Auto Confirm on, since there's no email flow set up yet), turn
  off public sign-ups, and where to copy the Project URL + anon key
  from. Explicit about **never** sending me the `service_role` key —
  this app is designed to never need it anywhere.
- Installed `@supabase/supabase-js` and `@supabase/ssr` (the current,
  non-deprecated packages for Next.js App Router — not the older
  `@supabase/auth-helpers-nextjs`), ready for Step 2. No other source
  changed.

### Decisions and why

- **Two RLS policies, not three.** A single `for all` policy already
  covers select/insert/update/delete for the `authenticated` role, so
  there's no separate "authenticated can read all" policy needed on top
  of it — just that policy plus "public can read published rows."
- **Not `auth.uid()`-pinned to a specific admin ID.** Supabase sign-ups
  will be off and exactly one user will ever exist once step 3 of the
  setup doc is done, so "only your user can write" is already true for
  *any* authenticated session — there's no second user who could ever
  log in to test the difference. Pinning to a specific UUID would need
  a second SQL step after the user exists (its ID isn't known until
  then) for no real gain here. Worth tightening later only if a second
  Supabase Auth user is ever added for some other reason.
- **`"order"` kept as the column name**, quoted everywhere in the SQL
  since it's a reserved word, rather than renaming it in the database —
  avoids the column and `Project.order` (`src/types/project.ts`)
  diverging for no reason.
- **`start_date` is `text`, not a SQL `date`** — matches the existing
  Zod regex (`^\d{4}-\d{2}$`) and `formatStartDate()`'s string-split
  parsing in `src/app/projects/[slug]/page.tsx`. Neither needs to
  change once Step 2 swaps the data source.
- **Seed data is the real content, not placeholders** — the table
  starts in exactly the state the live Markdown-backed site is already
  in, so Step 2's swap is a true like-for-like replacement, not a
  content regression to notice and fix.
- **`project-images` bucket is public-read, authenticated-write** — the
  public case study pages must keep showing screenshots with no login;
  only the signed-in admin can upload/replace/delete them.

### Interview answers

- `11-admin-page.md`'s interview questions ("How do you make sure only
  you can edit projects?", "authentication vs. authorization", "why
  check the user again in the Server Action", "where do secret keys
  live") are answered once Steps 3–6 actually exist to describe —
  deferred to that section.

### Open — waiting on the user

- Create the Supabase project, run `supabase/schema.sql`, create the
  one admin user, turn off sign-ups, and send back the Project URL +
  anon key (`docs/supabase-setup.md` has the exact steps). Everything
  else in spec 11 is blocked on this.

---

## 11 · Admin page (Phase 2) — Steps 2–6: the rest of it

With the Supabase project, schema and admin user in place (confirmed
live), built everything spec 11's remaining steps ask for and tested
all of it against the real database — not just a build check.

### What was built

- **Route restructure**: `src/app/` split into `(marketing)` (every
  existing public page, moved unchanged) and `(admin)` — two separate
  root layouts, Next's supported pattern for "public site" vs. "private
  tool" shells with no shared chrome. `src/lib/fonts.ts` is the one
  place `next/font` is configured now, so both layouts stay in sync.
- **`src/middleware.ts`**: redirects a signed-out visitor from any
  `/admin/*` page to `/admin/login`, and a signed-in one away from
  `/admin/login` back to `/admin`. Layer 1 of the spec's three.
- **`src/lib/supabase/server.ts`** (cookie-aware client, for Server
  Components/Actions with a real request) and a plain cookie-free
  client inside `src/lib/projects.ts` (for the public reads and
  `generateStaticParams`, which has no request to read cookies from).
- **`src/lib/projects.ts`**: `getProjects()`/`getProjectBySlug()` now
  query Supabase (filtered to `published = true`) instead of reading
  Markdown; same names, same signatures, so no public page changed.
  Added `getAllProjectsAdmin()`/`getProjectByIdAdmin()` (no `published`
  filter, admin-only) and `getPublishedSlugs()` (the
  `generateStaticParams`-safe one).
- **`src/types/project.ts`**: added `id`, `published`, `createdAt`,
  `updatedAt`.
- **Auth**: `/admin/login` (email + password), a `signIn` Server Action,
  a `signOut` action with a button on the admin table.
- **`/admin`**: a table of every project regardless of `published`,
  with Publish/Unpublish, Edit, Delete (with a real `confirm()`), and
  up/down reorder buttons — all plain `<form>`s except the one Delete
  button that needs `confirm()`'s browser dialog.
- **`/admin/projects/new`, `/admin/projects/[id]/edit`**:
  `ProjectForm.tsx`, one Client Component shared by both — a field per
  `Project` property, a Markdown `<textarea>` with a live preview
  (reusing `CaseStudyBody` directly, so the preview is pixel-identical
  to the real case study page), and file-upload buttons for the cover
  image and each screenshot.
- **`src/app/(admin)/admin/actions.ts`**: `createProject`,
  `updateProject`, `deleteProject`, `togglePublished`, `reorderProject`,
  `uploadProjectImage`, `signOut` — every one calls `requireUser()`
  first (layer 2), validates with `projectFormSchema`
  (`src/lib/validation/project.ts`), and calls `revalidatePath` on
  success.
- **`next.config.ts`**: allow-listed the Supabase Storage hostname
  (derived from `NEXT_PUBLIC_SUPABASE_URL`, not hardcoded) so
  `next/image` will serve uploaded screenshots.
- Three new `danger`/`danger-bg`/`danger-border` color tokens in
  `globals.css`, for the admin area's error messages and delete button.

### Decisions and why

- **Public reads use a cookie-free client; admin reads use the
  cookie-aware one.** Tried the cookie-aware client everywhere first
  (simpler, one client) — it broke `npm run build` outright: Cache
  Components treats touching `cookies()` as dynamic, runtime data, which
  made the home page un-prerenderable even for an anonymous visitor
  with no session to read. Splitting the two preserves spec 09's
  static-generation performance work for the public site, since public
  pages never needed session-awareness in the first place.
- **`"use cache"` on `getProjects()`/`getProjectBySlug()`.** Even the
  cookie-free client's `fetch()` is "uncached data" to Cache Components.
  Same pattern `Footer.tsx`'s `CurrentYear()` already uses — and since
  every admin write action calls `revalidatePath`, a saved change still
  shows up immediately despite the cache.
- **`export const instant = false` on the whole `(admin)` layout**, not
  per-page — every page under it reads an auth cookie or `searchParams`
  one way or another, so there's nothing there Cache Components' static
  prerendering could help with anyway.
- **`src/middleware.ts`, not a root `middleware.ts`.** Next.js expects
  middleware co-located with `src/` once a project uses that directory
  — placing it at the project root (my first attempt) meant it silently
  never ran at all, which live testing caught immediately: `/admin`
  rendered the real table with no session. Worth flagging here loudly
  since nothing in the build or typecheck would have caught it.
- **Two `GRANT`s added to `schema.sql`, run live after the fact.**
  Supabase's Table Editor applies baseline `GRANT`s automatically when
  you create a table through the UI; raw SQL in the SQL Editor doesn't.
  Postgres checks those grants *before* RLS ever runs, so without them
  every query failed with "permission denied," not an RLS-related
  message — easy to mistake for an RLS bug. Fixed in the committed
  schema file and applied to the live database.
- **Stack is one comma-separated field, images are one JSON-serialized
  hidden input.** `11-admin-page.md` asks for "a form for every field,"
  not a polished tag/gallery editor, for a tool exactly one person uses.
- **No `auth.uid()`-pinned RLS** (decided in Step 1, confirmed still
  right here): sign-ups are off, so "authenticated" can only ever be
  the one admin account created in `docs/supabase-setup.md`.

### Interview answers

- **"How do you make sure only you can edit projects?"** Three
  independent layers: `src/middleware.ts` redirects a signed-out
  request away from any `/admin` page before it renders; every Server
  Action in `actions.ts` calls `requireUser()` and throws if there's no
  session, regardless of what middleware already did; and Postgres
  Row Level Security (`supabase/schema.sql`) refuses the write at the
  database level even if the first two were somehow bypassed —
  confirmed live by sending a raw, signed-out `fetch` straight at
  Supabase's REST API and getting back `42501: new row violates row-
  level security policy`, not just trusting that the policy exists.
- **"Authentication vs. authorization?"** Authentication is proving
  *who* you are — Supabase Auth's `signInWithPassword` checking an
  email/password pair. Authorization is what that identity is
  *allowed to do* once known — here, the RLS policies and the
  `requireUser()` checks, which don't care how you authenticated, only
  whether you did.
- **"Why check the user again in the Server Action if middleware
  already did?"** Middleware only guards a page *navigation* through
  its matcher. A Server Action is its own callable endpoint — a request
  aimed straight at it (not through a page load) skips middleware
  entirely. `requireUser()` is the real gate; middleware is the one that
  makes a signed-out visitor's experience clean (a redirect instead of
  an error) before they'd ever get that far.
- **"Where do secret keys live, and which must never reach the
  browser?"** `NEXT_PUBLIC_SUPABASE_URL` and the publishable/anon key
  are meant for the browser — RLS, not key secrecy, is what protects
  the data behind them. `.env.local` (gitignored) holds both locally;
  Vercel's project env settings hold them in production. The
  `service_role` key, which bypasses RLS entirely, never appears
  anywhere in this app — not in an env var, not on the server, not in
  the browser — confirmed by grepping the whole repo for the literal
  string "service_role" and finding only this explanatory comment and
  these docs, never a real key.

### Verified live (not just built)

- `npm run build` succeeds against the real Supabase project — home
  page and both case studies statically prerendered, `/admin/*` all
  dynamic.
- Public pages read real data from Supabase (confirmed the Markdown
  files' exact content now round-trips through the database).
- `/admin` and `/admin/projects/new` both redirect to `/admin/login`
  when signed out; signing in with the real admin account reaches the
  table; wrong password shows "Incorrect email or password"; signing out
  re-locks both routes.
- Created, published, edited, reordered (with the public home page's
  order updating immediately both times) and deleted a real test
  project — the public site never showed it until it was published,
  and stopped showing it the moment it was deleted.
- Uploaded a real file through the cover-image control; it landed in
  Supabase Storage's `project-images` bucket and its returned URL is
  publicly fetchable with no auth (checked directly with `curl`, not
  just inside the app).
- The signed-out-write RLS check above.

### Open

- **Confirm an uploaded screenshot actually renders on the live case
  study page once deployed.** The upload itself works and the stored
  URL is genuinely public (verified above), but `next/image` couldn't
  preview it in *this* local dev environment — this machine's network
  resolves the Supabase hostname to a `64:ff9b::/96` address (a NAT64
  pattern), which Next's image proxy treats as a possible SSRF target
  and refuses by default (`images.dangerouslyAllowLocalIP`). That's a
  local-network artifact, not a code or config bug, and not something
  to weaken SSRF protection over; Vercel's network won't have it. Needs
  one real check after deploying.
- Clean up two leftover test images in the `project-images` bucket from
  this session's upload test (harmless, unreferenced by any project,
  but worth deleting next time the Storage dashboard is open).
- `README.md`'s Features list could mention the admin feature once it's
  deployed and re-checked live — `11-admin-page.md`'s "Done when" asks
  for this, without listing any keys (it won't — none exist in this
  app to list).
- Real-phone check still needed (standing item) — now also covers
  whether the admin form is usable on a phone, though it's a one-person
  tool so this matters less than the public site.

## 11 · Admin restyle from mockup (follow-up to Steps 2–6)

### What was built

The user added an "Admin (Phase 2)" page to the Portfolio Mockups canvas
(six artboards: sign in, projects list phone/desktop, editor phone/
desktop light/dark) and asked to make it a reference. `docs/
mockup-reference.md` now has a full "Admin" section with exact values;
every admin screen was rebuilt to match it:

- **Theme toggle in the admin area**, reusing the existing
  `ThemeToggle.tsx` unchanged — the mockup draws both a light and a
  dark artboard but no toggle button, so where it lives was the user's
  call (chosen: admin header + sign-in page corner). `(admin)/layout.tsx`
  now wraps children in the same `next-themes` `ThemeProvider` as the
  public site, sharing its saved choice.
- **`AdminHeader.tsx`** (new): the JK badge/"Admin"/View link/theme
  toggle/Sign out row, shared by the list and both editor pages.
- **`StatusPill.tsx`** (new): the Published/Draft pill, shared by the
  list rows and the editor's h1.
- **`admin/page.tsx`**: phone cards below `md:`, the mockup's table at
  `md:` and up, both built from one `projects.map` — not two separate
  queries or branches.
- **`DeleteProjectButton.tsx`**: replaced `confirm()` with a native
  `<dialog>` (`showModal()`/`close()`), matching the mockup's modal
  exactly (title, body text, Cancel, solid danger Delete). Portaled to
  `document.body` via `createPortal` — the editor page now also
  renders this component inside its own big `<form>`, and a `<form>`
  can't validly nest inside another one; portaling the dialog out
  avoids that entirely and matches how a native dialog's top-layer
  rendering already behaves.
- **`ProjectForm.tsx`**: rebuilt into the mockup's card layout (Basics/
  Tech stack/Links/Case study in the main column, Visibility/Cover
  image/Screenshots/Delete in the sidebar). Field `name`s are
  unchanged, so `formDataToProjectInput` didn't need to change. New
  interactive pieces: a chip editor for `stack` (still submits as one
  comma-joined hidden input), a `role="switch"` control for
  `published` (a hidden input only rendered when on, same as the old
  checkbox's implicit "unchecked = absent" behavior), and Write/
  Preview tabs for the Markdown body below `md:` (side-by-side above
  it).
- **`actions.ts`**: `createProject`/`updateProject` now redirect to
  `/admin?saved=1` instead of `/admin`, so the list can show the
  mockup's "Saved" toast after landing back on it. `deleteProject` now
  redirects to `/admin` itself (it didn't redirect before) — it's
  reachable from the editor's own Delete card now, not just the list,
  so the user needs somewhere to land once the page they were on is
  gone.
- **Tokens** (`globals.css`): added `shot`/`draft`/`switch-off`/
  `on-danger`/`scrim`, and corrected `danger` (dark)/`danger-border`
  (both themes) to the mockup's actual values — spec 11 had picked
  reasonable-looking values at the time, without a mockup to check
  against yet.

### Decisions and why

- **Reused `DeleteProjectButton` in the editor's Delete card** (outline
  variant) instead of writing a second delete-confirm component — same
  dialog, same Server Action, just a different trigger style, so one
  `variant` prop covers both.
- **Status stays free text**, not the mockup's 3-option `<select>` —
  real rows need values like "In development" plus a separate
  `statusNote`, which the mockup's simplified version has no room for.
  Documented in `mockup-reference.md` as a deliberate deviation.
- **No cover-image alt field** — the mockup draws one, but `Project`
  has no cover-alt column; only the case study's screenshot `alt`
  fields exist, and adding a column for one field this form would be
  the only user of felt like scope the user didn't ask for.
- **Screenshot rows keep inline Alt text/Caption inputs** instead of
  the mockup's single-line-plus-pencil-icon design — both fields need
  to be *editable* here, not just visible.

### Interview answers

- *What should "make it a reference" cover?* Document it in
  `mockup-reference.md` **and** restyle the admin to match — not
  documentation only.
- *Where should the theme toggle live, since the mockup has no button
  for it?* In the admin header (next to Sign out) and on the sign-in
  page, reusing the existing component and its saved localStorage
  choice.

### Verified live

All of the following against `npm run dev` with the real Supabase
project (Playwright, 390px and 1440px, both themes):

- Sign in renders per the mockup in both themes; theme choice persists
  across navigation (shared localStorage key with the public site).
- The list shows cards on phone and the table on desktop, built from
  the same data; status pills, thumbnails (real cover image or the
  `shot` placeholder) all correct.
- The delete-confirm dialog matches the mockup pixel-for-pixel
  (scrim, card, Cancel/Delete) and Cancel closes it.
- The editor's tech-stack chips add and remove correctly (hidden
  `stack` input stays a comma-joined string underneath).
- The phone Write/Preview tabs switch the Markdown textarea and the
  live `CaseStudyBody` preview correctly.
- A full save round-trip on the real `urs-payroll` project (added a
  tech-stack chip, saved, removed it, saved again) correctly redirected
  to `/admin?saved=1`, showed the "Saved" toast, and left the public
  home page unaffected.
- Confirmed the pre-existing `Date.now()` Cache Components dev-mode
  console warning on `/admin` and `/admin/projects/[id]/edit` already
  existed before this restyle (checked against the unmodified code via
  `git stash`) — not a regression introduced here, and `npm run build`
  still produces a clean production build with both routes correctly
  marked fully dynamic (`ƒ`), so this doesn't show in production.
- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.

### Open

- The cover-image/screenshot NAT64/SSRF local-network limitation noted
  in the previous section is unrelated to this restyle and still
  stands as its own open item.
- No new open items from this pass — the sticky phone Save/Cancel bar,
  the switch control, and the dialog-based delete confirm were all
  exercised live above.

## 12 · Fix: blurry case study screenshots

### What was built

The `urs-payroll` case study's cover screenshot (a real ~2.1:1 app UI
image, uploaded via the spec-11 admin) looked visibly blurry and had
"University of Rizal System" cropped off both edges — reported by the
user from the live site.

### Decisions and why

- **Root cause**: the case study page put every cover/screenshot image
  in a fixed-ratio box (16:9 cover, 4:3 gallery) with `fill` +
  `object-cover`, sized from the mockup's placeholder artboards. A real
  screenshot is whatever shape its app's UI is, not 16:9/4:3, so
  `object-cover` crops it to fit — and does so by scaling the image
  *up* until it's wide enough to fill the box, then cropping the
  excess height. The `sizes` hint, written for an un-cropped image,
  asked the browser for a file only as wide as the box itself, so the
  crop-then-fit math forced an upscale of a smaller source file: the
  blur.
- **Fix, from the user's choice ("Natural shape")**: both images now
  render at their real aspect ratio (`width`/`height` as a layout
  placeholder only, `h-auto w-full` to settle to the real shape once
  loaded) instead of being forced into a fixed box. Nothing is cropped
  and nothing is upscaled past its natural size for these display
  widths. The empty-state placeholder (no cover image yet) keeps the
  mockup's 16:9 box, since there's no real image to take its shape
  from. The home page's `ProjectCard.tsx` grid keeps its 16:9 crop —
  unchanged — since those sit in a grid where card rows need to line
  up, which the single case-study image doesn't.
- **`quality={90}`** on both (up from the default 75): screenshots are
  mostly small UI text, which shows compression softening more
  noticeably than a photo would at the default quality. Next 16
  requires quality values to be explicitly allow-listed
  (`images.qualities` in `next.config.ts`); added `[75, 90]` rather
  than widening it further, since nothing else on the site needs a
  non-default quality.
- Documented as a deviation from the mockup, not a correction to it —
  the canvas only ever drew placeholder boxes for these, never a real
  screenshot, so there was nothing in it to get wrong. See
  `docs/mockup-reference.md`'s "Case study page" section.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright against `npm run dev`: confirmed the `<img>` no
  longer carries `object-cover`/a fixed-ratio wrapper, `sizes` is
  unchanged, and its `srcset` now requests `q=90` at each width.
  Confirmed via `git stash`/`git stash pop` that the optimizer's 400
  (can't reach Supabase Storage from local dev — the same NAT64/SSRF
  limitation noted in the Open items below) happens identically on the
  unmodified code, so it isn't something this change caused.
- Local dev can't fetch the actual image bytes through the optimizer,
  so the fix's visible effect was confirmed on the live site after
  deploying (commit `ae46272`, pushed 2026-12-04): the `/_next/image`
  request that returned 400 locally returns 200 in production, and
  Playwright against the live `urs-payroll` page confirms the cover
  renders full-width and sharp, with "University of Rizal System"
  (previously cropped) fully visible in the frame.

### Open

- Carried over, unrelated to this fix: the two leftover test images in
  the Supabase `project-images` bucket. (The NAT64/SSRF local dev
  limitation itself stays open — it only ever blocked local checks,
  not production — but the live check above is what this fix needed.)

## 13 · Screenshot viewer

### What was built

Every screenshot on a case study page (the cover image and each
gallery image) is now clickable, opening a larger view: a modal with
Previous/Next, a "n / total" counter, a caption if the image has one,
and a close button. Requested after the blur fix above, since at the
page's 760px max-width a detailed app screenshot is still shown well
under its real size.

### Decisions and why

- **Native `<dialog>` + `showModal()`**, the same choice as the admin
  delete confirm (`DeleteProjectButton.tsx`) — free focus trapping,
  Esc-to-close, and the existing `dialog::backdrop` scrim, with no
  hand-rolled modal code.
- **Provider/trigger split** (`src/components/ScreenshotViewer.tsx`):
  `ScreenshotViewerProvider` is the one Client Component (holds the
  open index and the `<dialog>`); `ScreenshotTrigger` wraps each
  existing, server-rendered `<Image>` in a button via context. This
  keeps the case study page and `CaseStudyBody` as Server Components —
  only the click/keyboard handling needed the browser, per CLAUDE.md's
  "Server Components by default."
- Unlike `DeleteProjectButton.tsx`, **no portal or mounted check**: the
  viewer isn't nested inside a `<form>`, and `showModal()` already
  renders in the browser's top layer regardless of where the dialog
  sits in the React tree, so there's no SSR/hydration concern to guard
  against.
- **One combined image set**, cover first then the gallery, so Next
  from the cover goes into the gallery and wraps back around — one
  viewer, not two.
- **The large image renders only while the dialog is open** (`current
  &&` inside the dialog), so clicking a thumbnail is what triggers the
  bigger download; the page itself never loads two sizes of the same
  file up front.
- **`object-contain`, capped at `100dvh − 170px`**: the viewer's job is
  to show the whole screenshot, sharp, never cropped — unlike the
  thumbnails (which stay natural-aspect from the fix above, since they
  also don't crop, just smaller). The height cap is a budget for the
  counter/close row, gap and optional caption, sized so the dialog
  never needs its own scrollbar at common viewport heights.
- **Scroll lock via CSS, not JS**: added
  `html:has(dialog[open]) { overflow: hidden; }` to `globals.css`'s
  `@layer base`, instead of a `useEffect` toggling a body class. One
  rule covers every `<dialog>` on the site (this viewer and the admin
  delete confirm), and it can't drift out of sync with the dialog's
  own open state the way a manually-toggled class could.
- No swipe gesture on phone — the Previous/Next buttons already cover
  it at the same 44px size as everywhere else on the site, and native
  pinch-zoom still works inside the dialog on top of that.
- Nothing in the mockup canvas draws this (its screenshots are
  placeholder boxes), so it's built entirely from patterns the site
  already has (the delete dialog's card, the header's icon buttons),
  documented in `docs/mockup-reference.md`'s case study section rather
  than presented as matching an artboard.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright against `npm run dev`, on `urs-payroll` (cover +
  1 gallery image) at 1440px and 390px, light and dark:
  - Clicking the cover opens the dialog at "1 / 2"; Next goes to the
    gallery image ("2 / 2"); Next again wraps to "1 / 2". The → key
    does the same from the keyboard.
  - Esc closes it and returns focus to the button that opened it
    (native `<dialog>` behavior — nothing extra needed for this).
  - Dispatching a click on the dialog element itself (the backdrop/
    padding area, not the inner content) closes it, confirming the
    backdrop-click handler.
  - `html`'s computed `overflow` is `hidden` while the dialog is open
    and back to `visible` once closed.
  - All three controls (Close, Previous, Next) measured 44×44px.
  - On `wooden-bizarre` (no cover image, no gallery): no triggers
    render, nothing errors.
  - No new console errors — only the pre-existing NAT64/SSRF image-
    optimizer 400s (unrelated, see the fix above) and a one-time dev
    diagnostic already covered in Open items elsewhere.
- Local dev couldn't fetch the real image bytes (NAT64/SSRF), so the
  enlarged image showed as broken locally; the markup (correct
  `sizes`, `object-contain`, lazy mount) was verified structurally
  there, then confirmed in full on the live site after deploying
  (commit `ae46272`, pushed 2026-12-04): opened the viewer from the
  live `urs-payroll` cover ("1 / 2"), the screenshot renders large and
  sharp; Next advances to the gallery image ("2 / 2"), also sharp.

### Open

- Same carried-over item as the fix above: the two leftover test
  images in the Supabase bucket.

## 14 · Real logo, new resume

### What was built

Replaced the plain `bg-accent`/"JK"-text placeholder badge (public
header, admin header, admin login page) with the user's real logo — a
rounded navy tile with vector "jk" letters and a cursor bar, generated
with a light-mode and a dark-mode variant — and replaced the generic
placeholder `icon.png`/`opengraph-image.png` with the matching
branded versions, plus new `icon.svg`, `favicon.ico` and
`apple-icon.png`. Also confirmed `public/resume.pdf`, which the user
had already replaced on disk, needs no code change and serves the
real content.

### Decisions and why

- **New `src/components/Logo.tsx`**, one shared Server Component
  instead of repeating the swap in three files. Renders both the
  light and dark SVG as plain `<img>` tags, always both in the DOM,
  shown/hidden with `dark:hidden` / `hidden dark:block` — the same
  technique `ThemeToggle.tsx` already uses for its moon/sun icons.
  Picks the right logo on the very first paint with zero client JS and
  no flash; no "mounted" check needed, since this is pure CSS, not
  something that reads `document`.
- **Plain `<img>`, not `next/image`**: Next's optimizer refuses to
  transform SVGs unless `dangerouslyAllowSVG` is turned on, and there
  is nothing to optimize on a vector file this small anyway. The
  `@next/next/no-img-element` lint rule is disabled on each tag with a
  comment explaining why, matching this codebase's convention of
  explained disables rather than unexplained ones.
- **`alt=""` on both images**: decorative in all three places — the
  text beside it ("John Kenneth", "Admin", the "Admin sign in"
  heading) already says what it is. This also quietly fixes a small
  pre-existing wart in the public header: the old text badge made the
  logo link's accessible name read "JKJohn Kenneth" (the span's own
  letters plus the adjacent name); an empty alt makes it just "John
  Kenneth".
- **The logo's own colors stay out of `globals.css`'s token system.**
  Its tile is a fixed brand navy in both variants (`#0b2a5b` light /
  `#15305a` with a `#2b4a78` outline, dark) — unlike `accent`, which
  deliberately changes value between themes for UI contrast, a
  wordmark/logo conventionally doesn't recolor itself with the theme,
  it swaps to a pre-drawn dark-mode-legible version instead. No new
  token was added for this.
- **File layout**: the user's generated bundle arrived at
  `public/images/logo/` with an `app/` folder (meant for `src/app/`,
  where Next's file-based icon/opengraph convention picks it up with
  no code) and a `public/` folder (meant for `public/`, for the header
  logo). Moved `app/`'s five files straight into `src/app/`. Flattened
  `public/`'s two SVGs to `public/images/logo/logo.svg` and
  `logo-dark-bg.svg` — not nested under another `public/`, matching
  the existing `public/images/projects/` convention for where site
  images already live. Deleted the bundle's own `README.md` once
  applied, since left in place it would otherwise be served as a
  public file at `/images/logo/README.md`.
- **`opengraph-image.alt.txt` left unchanged** — it already describes
  the person, not the old placeholder icon, so it still reads
  correctly against the new image.
- **`resume.pdf`**: every reference to it (`links.ts`, `Header.tsx`,
  `MobileMenu.tsx`, `Contact.tsx`) uses the stable `/resume.pdf` path,
  so swapping the file needed no code change. Read the new PDF to
  confirm it's the real, complete resume (not a placeholder) — it is.
  Noted, not acted on: the resume includes a phone number, which is
  the user's own document and choice, but `CLAUDE.md`'s "no phone
  number anywhere on the public site" rule was written with the
  site's own pages in mind — worth the user double-checking that's
  still what they want now that the file itself is reachable from the
  site.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass. The build's route list now includes
  `/apple-icon.png`, `/icon.png`, `/icon.svg` and `/opengraph-image.png`
  as generated static routes.
- Via Playwright against `npm run dev`, light and dark, at 1440px:
  - Public header, admin header and the admin login page all show the
    real logo tile, and the correct variant swaps immediately with the
    theme toggle (no flash).
  - The public header link's accessible name reads "John Kenneth"
    (confirmed via an accessibility snapshot) — the old "JKJohn
    Kenneth" duplication is gone.
  - The page's `<link rel="icon">`/`apple-touch-icon"` tags resolve to
    `favicon.ico`, `icon.png`, `icon.svg` and `apple-icon.png`.
  - No new console errors — the two that appeared on `/admin` (an
    image-optimizer 400 and the `Date.now()` prerendering diagnostic)
    are both pre-existing and already documented elsewhere in this
    file, unrelated to this change.
  - `curl`'d `/resume.pdf` from the dev server: 200, and its MD5
    matches the file on disk.
- `git status` after the file moves showed exactly the intended set:
  nothing stray left under the old `public/images/logo/app/` or
  `/public/` paths (both removed).

### Open

- Verifying the admin login flow signed the real admin session out
  (needed to screenshot the login page's logo) — the user will need
  to sign back in at `/admin/login` next time they visit.
- Carried over, unrelated: the two leftover test images in the
  Supabase bucket.

## 15 · Smooth scroll for nav links

### What was built

The header's nav links (`About`, `Projects`, `Skills`, `Contact` — all
`/#section` anchors from `src/data/nav.ts`, shared by `Header.tsx` and
`MobileMenu.tsx`) now glide to their section instead of jumping.

- `globals.css`: `scroll-behavior: smooth` on `html`, inside
  `@media (prefers-reduced-motion: no-preference)` so visitors who've
  asked their OS for less motion still get an instant jump.
- `(marketing)/layout.tsx` and `(admin)/layout.tsx`: added
  `data-scroll-behavior="smooth"` to `<html>`.

### Decisions and why

- CSS only, no JS, no component changes — `Header.tsx` and
  `MobileMenu.tsx`'s links were already plain `<Link href="/#section">`
  anchors; the browser's native anchor scrolling does the rest once
  `scroll-behavior` is smooth.
- Next 16 stopped forcing `scroll-behavior: auto` during route
  navigation by default (checked
  `node_modules/next/dist/docs/app/guides/upgrading/version-16.md`).
  Without `data-scroll-behavior="smooth"`, a real page change (e.g.
  the browser back button off a case study page) would inherit the
  smooth scroll too and animate the whole page into position — slow
  and disorienting for something that should be instant. The
  attribute tells Next's router the smooth scroll is intentional, so
  it only disables its own override for `onlyHashChange` navigations
  (confirmed in `disable-smooth-scroll.js`) — same-page hash clicks
  stay smooth, real route changes stay instant. It also silences
  Next's dev-only "missing-data-scroll-behavior" warning.
- Added the attribute to the admin layout too, even though admin has
  no hash nav — the CSS rule is global (one `globals.css`, both route
  groups), so this keeps admin's own route changes instant rather than
  leaving them to accidentally inherit smooth scroll.
- Checked the one risk from the plan — the mobile menu panel closing
  while the scroll animation runs, possibly shifting layout and
  landing short. At 390px, tapping a link in the open menu closes the
  panel and still lands exactly under the header (confirmed via
  `getBoundingClientRect()`), so no extra JS fix was needed.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright against `npm run dev`:
  - 1440px: sampled `window.scrollY` every frame after clicking
    "Contact" — it climbed gradually (0 → 2112 over ~35 frames), not
    in one jump, confirming the animation runs. Clicking "About"
    landed its heading right under the sticky header
    (`scroll-mt-20`'s ~15px gap, matching the existing sections).
  - 390px: opened the mobile menu, tapped "Skills" — the panel closed
    and the page still landed correctly under the header.
  - From a case study page, the `Date.now()`/image-400 console entries
    are the same pre-existing, unrelated issues already documented
    above; no `missing-data-scroll-behavior` warning appeared on
    either layout.
  - Emulated `prefers-reduced-motion: reduce` — computed
    `scroll-behavior` fell back to `auto` (instant).

### Open

None.

## 16 · Phone hero reorder

**Superseded by "17" below:** the photo+name pairing this section
describes didn't survive the follow-up — the name doesn't fit on one
line beside a 96px photo at any readable size, so 17 moved the photo
back beside the pill (the mockup's original pairing) and gave the name
its own full-width row instead. Left as-is below for the history of
*why* the first attempt was tried.

### What was built

User feedback on the live phone layout: the hero felt out of order —
photo paired with the status pill, name and line below that. Reordered
`src/components/Hero.tsx` so the photo pairs with the `<h1>` instead,
with the pill/location row moving below both. Desktop (`md:`) is
unchanged.

New phone order: photo + name side by side → pill + location → line →
buttons.

### Decisions and why

- **Same single-grid approach as before** (one copy of each element in
  the DOM; `md:` classes only move grid placement) — no new markup
  duplication, no JS.
- **The name/line wrapper was split into two separate grid items.**
  They used to share one flex column so the h1 and line could sit
  closer together (12px) than the grid's own row gap (20px). Now that
  the pill row sits between them, that pairing no longer applies, so
  both just use the grid's `gap-y-5` (20px) like every other row —
  simpler, and the user's requested order didn't ask for a particular
  gap between name and line.
- **DOM order changed to put the `<h1>` before the pill**, not just the
  pill before the name like before. That's a small accessibility
  improvement on top of the requested reorder: a screen reader now
  meets the page's one `<h1>` first, before the status pill, on both
  phone and desktop. The trade-off: on desktop the pill still sits
  visually *above* the name (unchanged from before), so sighted-and-SR
  users there get DOM order slightly out of step with visual order for
  these two non-interactive items. Accepted deliberately — neither is
  interactive (no tab-order impact), and matching the phone fix without
  touching desktop's proven layout mattered more than a purely
  cosmetic DOM reorder on a screen that already worked.
- **Photo's `row-[1/4]` → `row-[1/5]`.** Splitting the name/line wrapper
  added a fourth row to the desktop column (pill, name, line, actions),
  so the photo needs to span one row further to stay centered beside
  all of them.
- **`docs/mockup-reference.md`** got a one-line note on the Hero phone
  entry pointing back here, so a later pass doesn't "fix" the layout
  back to the mockup's original photo+pill pairing.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright against `npm run dev`:
  - 390px and 360px, light and dark: photo sits beside the name
    (vertically centered on it), pill/location row directly below,
    then the line, then the buttons — matches the requested order, no
    overflow or clipping either width. At 360px the name wraps to three
    lines instead of two; still fits cleanly, no fix needed.
  - 1440px: pixel-identical to before the change — pill above the name,
    line, buttons on the left; photo centered on the right across all
    four rows.

### Open

None.

## 17 · Phone hero name, single line

**Superseded by "18" below:** the fixed 30px this section picked only
held at the exact 390px width it was tested against and still wrapped
on the user's own narrower viewport — 18 replaced it with a fluid
`clamp()`. Left as-is below for the measurement method, which 18 reused.

### What was built

Follow-up to "16": the user asked to keep the name on a single line on
phones. Measured against the actual rendered text first rather than
guessing — "John Kenneth L. Juralbal" at the mockup's 34px needs ~390px
of its own just for the text, which doesn't fit even across the
section's *full* content width (~350px at a 390px viewport), let alone
the ~220px column beside a 96px photo. Presented the trade-off to the
user (shrink to ~19–20px to stay beside the photo, or give the name its
own full-width row at ~30px, or accept wrapping) — they picked the
full-width row.

`src/components/Hero.tsx`, phone layout only (desktop `md:` untouched):
- Photo moved back beside the pill/location (col 2/row 1) — the
  mockup's original pairing from before "16".
- `<h1>` is now its own full-width row below that (`[grid-column:1/3]
  row-start-2`), sized at **30px** (down from 34px), `leading-[1.15]`.
- The line moved to row 3, actions to row 4 (unchanged from "16").

### Decisions and why

- **30px, not 34px, measured not eyeballed.** Cloned the real `<h1>`
  into the page with `white-space: nowrap` and measured its natural
  width via Playwright (`getBoundingClientRect`) before picking a size —
  389.78px wide at 34px, against ~350px of available content width at a
  390px viewport. 30px (389.78 × 30⁄34 ≈ 344px) clears that with a few
  px to spare.
- **No `whitespace-nowrap` on the `<h1>`.** First attempt added it as a
  belt-and-suspenders guarantee of one line. Tested at 360px (CLAUDE.md's
  390px baseline, but the previous spec's own stretch check) and it
  clipped the last letter of "Juralbal" and forced a horizontal
  scrollbar on the whole page (`document.documentElement.scrollWidth`
  364px against a 360px viewport) — the 30px size has enough margin at
  390px but not at every narrower width. Removing `nowrap` lets the name
  fall back to wrapping (confirmed clean 2-line wrap at 360px, no
  overflow) instead of ever clipping or causing scroll. Single line is
  only promised at the 390px baseline `CLAUDE.md` actually designs for;
  below that, a graceful 2-line fallback beats a broken one-line clip.
- **DOM order reverted to pill-before-name** (undoing "16"'s
  h1-before-pill change). That reorder was justified by the name sitting
  visually beside the photo; now that the pill is back beside the photo
  and the name is its own row below, DOM order matches visual order
  exactly again on both phone and desktop — removing the
  visual/reading-order mismatch "16" introduced on desktop, not just
  restoring the original.
- **Photo's row span stayed `row-[1/5]`** — still 4 rows on desktop
  (pill, name, line, actions), unchanged by this entry.
- **`docs/mockup-reference.md`** updated in place (not append-only like
  this file) since it's a living reference, not a log: the Hero phone
  entry now documents the 30px override with the actual measurement,
  replacing "16"'s now-incorrect note about the photo/name pairing.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright against `npm run dev`:
  - 390px: `<h1>` renders on one line, `document.documentElement.
    scrollWidth` (375px) stays under the 390px viewport — no horizontal
    overflow.
  - 360px: wraps cleanly to 2 lines ("John Kenneth L. / Juralbal"), no
    clipping, no horizontal scrollbar.
  - 1440px: pixel-identical to before this entry and before "16" —
    confirms desktop was never touched by either change.

### Open

None.

## 18 · Phone hero name, single line at every width

**Superseded by "19" below:** the user decided 2 lines is fine after
all, and asked for the name back at its original 34px — "19" reverted
this entry's `clamp()` entirely. Left as-is below for the measurement
method and the scrollbar-width finding, both still accurate and
reusable if a future request needs single-line text again.

**Follow-up to "17":** the fixed 30px chosen there was tuned for exactly
the 390px baseline and still wrapped to 2 lines on the user's own
(narrower) test viewport. Replaced the fixed size with a fluid one.

### What was built

`src/components/Hero.tsx`: the `<h1>`'s phone font-size changed from a
fixed `text-[30px]` to `text-[clamp(20px,8.7vw_-_5.7px,34px)]`. No
layout/structural change from "17" — same full-width row, same DOM
order, same desktop (`md:text-[60px]`, untouched).

### Decisions and why

- **Any single fixed px size is wrong for most phone widths.** "17"
  measured and picked 30px, which was correct *only* at 390px — the
  string "John Kenneth L. Juralbal" needs a different font-size at
  every width to stay on one line, since the available column width
  scales with the viewport but a fixed `text-[Npx]` doesn't. A fluid
  `clamp()` tied to `vw` is the actual fix, not another guess at a
  bigger fixed number.
- **The `8.7vw - 5.7px` slope came from a measurement, then a safety
  margin found by testing, not a single guess.** Measured the name's
  true one-line width at a known font-size via Playwright (cloning the
  real `<h1>` with `white-space: nowrap` and reading
  `getBoundingClientRect().width` — same technique as "17", repeated
  across widths), and compared it to the actual available column width
  (`h1.clientWidth`) at 320/360/375/390/414/430px. The first formula
  derived purely from `100vw - 40px` (the nominal content width inside
  `Container`'s `px-5`) was consistently ~15px too generous and
  wrapped at every width tested, not just the user's — because `vw` in
  Chrome includes the width a classic (non-overlay) scrollbar reserves
  on a page tall enough to scroll vertically, which this one always is,
  while the actual content box is narrower by that scrollbar's width.
  Added that margin into the slope instead of trying to detect or
  subtract the scrollbar directly (no reliable cross-browser way to do
  that in CSS alone) — confirmed ~11px of spare room at every width
  from 320–430px with the adjusted formula, so it holds even on a
  desktop browser resized narrow (this project's own test method) and,
  with more room still, on an actual phone (no reserved scrollbar
  space there at all).
- **Clamped 20px–34px.** 34px is the mockup's original size, reached
  once a phone is wide enough (~460px+) that the fluid formula would
  otherwise exceed it — matches "17"'s same reasoning. 20px is a floor
  for the narrow extreme (e.g. a zoomed-in phone browser) so the name
  never shrinks to the point of being hard to read; below that, it
  wraps instead (same graceful fallback as "17", just a lower trigger
  point).

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright against `npm run dev`, cloning the `<h1>` with
  `white-space: nowrap` to measure its true one-line width against the
  actual available column width (`h1.clientWidth`) at each size —
  confirmed fits (not just "looks like it fits") at 320, 360, 375, 390,
  414, 430, 460 and 480px, all with ≥11px of margin.
  - Screenshots at 320px and 390px: one line, sized proportionately
    (not too small at 320px, not oversized at 390px).
  - 1440px: pixel-identical to "17"/"16"/original — desktop was never
    touched by any of the three hero entries.

### Open

None.

## 19 · Phone hero name back to full size; pill vertically centered

User feedback on "18": keep the name at its original 34px — 2 lines is
fine — and vertically center the pill/location block against the photo
(it sat noticeably higher than the photo's middle).

### What was built

`src/components/Hero.tsx`:
- `<h1>` phone size reverted from "18"'s `clamp(20px, 8.7vw - 5.7px,
  34px)` back to the mockup's fixed `text-[34px] leading-[1.08]`. Still
  its own full-width row below the photo+pill row (the one structural
  change from "16"–"18" that's staying — see "17"'s reasoning for why
  the name doesn't fit beside a 96px photo at 34px no matter what).
- Pill + location block: added `self-center` (phone) /
  `md:self-auto` (desktop) to vertically center it against the photo
  it shares row 1 with, instead of the default top alignment.

### Decisions and why

- **No clamp, no fluid sizing — just the plain mockup value.** "16"
  through "18" were all chasing "the name must fit on one line," each
  attempt getting technically better at that one goal (fixed size →
  measured fixed size → fluid size) but moving further from the
  mockup's actual 34px with every step. The user's answer settled it:
  2 lines was never the problem to solve. Reverting removes all of
  that complexity — one plain token, matching desktop's reasoning
  exactly (fixed `60px`, always has been).
- **`self-center`, not a manual margin or padding nudge.** The pill
  block and the photo are both grid children of the same row
  (`row-start-1`); `self-center` is the grid alignment property made
  exactly for "center this item within its row's height" and adapts
  automatically if the photo's size or the pill's content ever changes
  — a fixed top-margin guess would only have been correct for today's
  exact text.
- **`md:self-auto` resets it on desktop**, not left to inherit
  `self-center` silently. On desktop the pill is the only thing in its
  row (the name/line/actions all moved to col 1's rows 2–4), so
  `self-center` there would have no visible effect regardless — but
  resetting it keeps the intent explicit rather than relying on that
  coincidence holding forever.

### Verified

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and
  `npm run build` all pass.
- Via Playwright at 390px: measured both boxes'
  `getBoundingClientRect()` — photo center `141.0px`, pill block center
  `141.0px` from the viewport top, an exact match. Name renders at 34px
  and wraps to 2 lines as expected, no overflow.
- 1440px: pixel-identical to every prior hero entry — desktop still
  untouched throughout "16"–"19".

### Open

None.
