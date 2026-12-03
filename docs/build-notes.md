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
