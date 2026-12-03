# 11 · Admin Page (Phase 2)

**Goal:** A private `/admin` area, only you can sign in to, where you add, edit, reorder and hide projects in the browser, including uploading screenshots.

**Start this only after files 01–10 are done and the site is live.** A finished portfolio without an admin page helps your applications; a half-built admin page doesn't.

---

## How it works

| Part | Tool | Job |
|---|---|---|
| Database | Supabase (PostgreSQL) | Stores projects instead of Markdown files |
| Login | Supabase Auth | Lets only you sign in |
| Image storage | Supabase Storage | Holds screenshots you upload |
| Saving changes | Next.js Server Actions | Run on the server, check you're signed in, write to the database |
| Protection | Next.js middleware + database rules | Keep everyone else out |

The free Supabase plan is enough for a portfolio. Note that free projects pause after a period of no activity; check Supabase's current rules when you sign up.

---

## Steps

**1. Database**
- Create a Supabase project and a `projects` table with the same fields as your `Project` type (file 04). Use `text[]` for `stack`, `jsonb` for `images`, and add `published` (boolean), `created_at` and `updated_at`.
- Make `slug` **unique**.
- Copy your two Markdown projects into the table.

**2. Swap the data source**
- Change only the inside of `getProjects()` and `getProjectBySlug()` (`src/lib/projects.ts`) to read from Supabase.
- Public pages should only see projects where `published` is true.
- Every public page should keep working without other changes. If one breaks, it was reading data some other way. Fix that.

**3. Lock it down (the most important step)**
- In Supabase Auth, **turn off public sign-ups**. Create one user: you.
- Turn on **Row Level Security (RLS)** for `projects`:
  - Anyone can **read** rows where `published = true`.
  - Only your user can **insert, update or delete**.
- Store Supabase keys in environment variables (`.env.local`, and in Vercel's settings). Never commit them.
- **Never** use the `service_role` key in the browser or in any client code. It bypasses RLS.

**4. Login**
- A `/admin/login` page with email and password, or a magic link.
- Middleware that sends anyone who isn't signed in from `/admin` to `/admin/login`.
- A sign-out button.

**5. Admin screens**
- `/admin`: a table of all projects (published or not), with Edit, Publish/Unpublish and Delete buttons, and up/down buttons to change `order`.
- `/admin/projects/new` and `/admin/projects/[id]/edit`: a form for every field. Use a plain `<textarea>` for the Markdown body, with a live preview next to it.
- Image upload to Supabase Storage, then save the image's URL in the project.
- Ask "Are you sure?" before deleting.

**6. Server Actions**
- One action each for create, update, delete, publish and reorder.
- **Each action checks that you're signed in again**, even though middleware already did. Never trust the page alone.
- Validate the form data before saving. The **Zod** library works well with TypeScript.
- After saving, refresh the public pages with `revalidatePath()` so changes show right away.

---

## Learn first

- Supabase Auth with Next.js (their official Next.js guide).
- Row Level Security policies. This is a security skill employers value.
- Server Actions and `revalidatePath()`.
- Middleware in Next.js.
- Zod for validation.

---

## Done when

- [ ] Visiting `/admin` signed out sends you to the login page.
- [ ] With a signed-out browser, sending a write request straight to Supabase is refused (test that RLS works).
- [ ] You can create, edit, hide, reorder and delete a project, and the public site updates.
- [ ] Uploaded screenshots appear on the case study page.
- [ ] No secret keys are in the GitHub repo. Search it for "service_role" to be sure.
- [ ] The README describes the admin feature and how it's secured, without listing any keys.

---

## Interview questions to be ready for

This feature gives you strong answers to common backend and security questions:
- "How do you make sure only you can edit projects?" Explain three layers: middleware, a check inside each Server Action, and RLS in the database.
- "What's the difference between authentication and authorization?"
- "Why check the user again in the Server Action if middleware already did?"
- "Where do you keep secret keys, and which key must never reach the browser?"
