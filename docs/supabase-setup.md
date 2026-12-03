# Supabase setup (spec 11, Step 1)

One-time steps to create the database the admin page will read and
write. Nothing here is secret except your account password and the
`service_role` key, which this project never needs — see the last
section.

## 1. Create the project

1. Go to [supabase.com](https://supabase.com) and sign up (GitHub sign-in
   is fine).
2. **New project** → give it a name (e.g. `portfolio`), set a database
   password (save it somewhere — you likely won't need it again, but
   it's your Postgres superuser password), pick a region close to you,
   **Create new project**.
3. Wait for it to finish provisioning (a minute or two).

Free-tier note: Supabase pauses a free project after a period of no
activity. Check Supabase's current rules when you're ready to rely on
it — a paused project needs manually unpausing from the dashboard
before the live site's admin page (or even the public pages, once they
read from here) will work again.

## 2. Run the schema

1. In the project, open **SQL Editor** (left sidebar).
2. **New query**, paste the entire contents of this repo's
   `supabase/schema.sql`, and **Run**.
3. It should finish with no errors. If it errors, stop and send me the
   exact error — don't try to fix the SQL yourself.
4. Open **Table Editor** → `projects` and confirm both projects
   (`urs-payroll`, `wooden-bizarre`) are there with `published` checked.

## 3. Create your one admin user

1. **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter the email and password you'll sign into `/admin` with.
3. Turn **Auto Confirm User** on (there's no email-sending set up yet,
   so without this the account would stay unconfirmed and unable to
   sign in).
4. **Create user**.

## 4. Turn off public sign-ups

1. **Authentication** → **Settings** (sometimes under **Providers** →
   **Email**, Supabase moves this between dashboard versions — look for
   "Allow new users to sign up").
2. Turn it **off**. This is step 3 of `11-admin-page.md` and the reason
   the RLS policies in `schema.sql` can safely trust "authenticated" to
   mean "you" — see `docs/build-notes.md` "11" for why.

## 5. Send me the API keys

**Settings** → **API**. Send me:
- **Project URL** (looks like `https://xxxxx.supabase.co`)
- **anon / public key** (the long string under "Project API keys" →
  `anon` `public`)

Both are safe to share in chat — they're meant to be used from the
browser, and Row Level Security (not key secrecy) is what actually
protects the data.

**Do not send me the `service_role` key.** It bypasses Row Level
Security entirely, and this app is designed to never need it — not in
the browser, not on the server, not in an env var. If you ever see it
asked for, that's a sign something's being built wrong.

Once I have the Project URL and anon key, I'll wire up the app (Steps
2–6 of `11-admin-page.md`) and test the whole thing live, including
confirming a signed-out request can't write to the database.
