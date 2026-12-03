# 10 · Deployment and README

**Goal:** Your portfolio is live at a public address, redeploys on every push, and its GitHub repo explains itself.

---

## Deploy on Vercel

1. Sign up at vercel.com with your GitHub account (the free **Hobby** plan, which is for personal, non-commercial sites like a portfolio).
2. Import your `portfolio` repo. Vercel detects Next.js; keep the default settings.
3. Deploy. You'll get an address like `your-project.vercel.app`.
4. In the project's Domains settings, rename it to something clean, for example `kennethjuralbal.vercel.app`, if that name is free.
5. From now on, every push to `main` redeploys automatically. Pushes to other branches get their own preview link.

**Custom domain (later, optional):** buy a domain such as `kennethjuralbal.com` and connect it in Vercel's Domains settings. Not needed now.

---

## Write the README

Your repo is public, so the README is part of your portfolio. Include:

- **Title and one line:** "Personal portfolio of John Kenneth L. Juralbal, built with Next.js, TypeScript and Tailwind CSS."
- **Live link** at the top.
- **A screenshot** of the home page.
- **Tech stack** as a short list.
- **Features:** Markdown-based projects, dynamic case study pages, responsive design, accessibility work, and Lighthouse scores.
- **How projects are added:** one Markdown file per project in `content/projects/`.
- **Run it locally:** `npm install`, then `npm run dev`.
- **Planned:** a private admin page for managing projects (Phase 2).

---

## After it's live

- [ ] Add the link to both resumes, in the header next to GitHub and LinkedIn. (Ask Claude to update the Word and PDF files.)
- [ ] Add it to LinkedIn: Contact info, and the **Featured** section.
- [ ] Pin the repo on your GitHub profile.
- [ ] Set `metadataBase` (file 09) to the live address and redeploy.
- [ ] Run Lighthouse on the live site.
- [ ] Send the link to one friend to test on their phone.

---

## Done when

- [ ] The site loads at its public address on a laptop and a phone.
- [ ] A small change pushed to `main` appears on the live site within a few minutes.
- [ ] The README has the live link, a screenshot and run instructions.

---

## Interview questions to be ready for

- "How is your portfolio deployed?" Compare it with Wooden Bizarre: there you set up Nginx, PM2 and SSL by hand on a VPS; here Vercel handles all of that. Being able to explain both is a strong answer.
