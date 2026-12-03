# 01 · Project Setup

**Goal:** A new Next.js project with TypeScript and Tailwind, running on your computer and pushed to a public GitHub repo.

---

## Steps

1. **Check your tools.** Install the current LTS version of Node.js and confirm `node -v` and `npm -v` work. Use Git and VS Code as usual.
2. **Create the project** with `create-next-app`. When it asks, choose:
   - TypeScript: **Yes**
   - ESLint: **Yes**
   - Tailwind CSS: **Yes**
   - `src/` directory: **Yes**
   - App Router: **Yes**
   - Import alias: keep the default (`@/*`)
3. **Run it** with `npm run dev` and open `http://localhost:3000`.
4. **Clean the starter page.** Delete the demo content in `src/app/page.tsx` and the demo styles in `globals.css`, keeping the Tailwind import line. Leave a single `<h1>` with your name.
5. **Add Prettier** so your code is formatted the same way every time. Add the Tailwind Prettier plugin, which sorts class names automatically.
6. **Create the empty folders** from the overview: `content/projects`, `public/images/projects`, `src/components`, `src/lib`, `src/types`.
7. **Create a public GitHub repo** named `portfolio` under StrydomPH, connect it, and push.
8. **Pin the repo** on your GitHub profile once the site is live (file 10).

---

## Learn first

- What the App Router is, and how a folder becomes a URL ("Routing" in the Next.js docs).
- The difference between **Server Components** (the default) and **Client Components** (`"use client"`). Most of this site should be Server Components.
- What `layout.tsx` does compared to `page.tsx`.

---

## Done when

- [ ] `npm run dev` shows a blank page with your name.
- [ ] `npm run build` finishes without errors.
- [ ] `npm run lint` shows no errors.
- [ ] Prettier formats a file when you save it.
- [ ] The code is on GitHub in a public repo.

---

## Interview questions to be ready for

- "What's the difference between a Server Component and a Client Component?"
- "Why did you choose Next.js over plain React with Vite?" (You've used Vite. A good answer mentions routing built in, server rendering for SEO, and that you wanted to learn it.)
