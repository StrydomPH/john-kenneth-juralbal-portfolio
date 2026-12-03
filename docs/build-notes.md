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
