-- Spec 11 (Admin page, Phase 2), Step 1: database.
--
-- Paste this whole file into Supabase's SQL Editor and run it once,
-- right after creating the project. See docs/supabase-setup.md for the
-- surrounding steps (creating the project, the one admin user, turning
-- off sign-ups, and where to find the API keys).
--
-- Mirrors src/types/project.ts field-for-field (snake_case columns for
-- the camelCase type fields), plus the four columns the written spec
-- adds on top of it: id, published, created_at, updated_at.

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  role text not null,
  stack text[] not null default '{}',
  -- Case-study details-box override only; falls back to stack.join(", ")
  -- when unset (src/types/project.ts) — nullable, not a default.
  stack_details text,
  status text not null,
  status_note text,
  -- Kept as text ("YYYY-MM"), not a date column, to match the existing
  -- Zod regex and formatStartDate() parsing — neither has to change
  -- when the app's data source swaps from Markdown to this table.
  start_date text not null,
  live_url text,
  repo_url text,
  demo_video_url text,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  -- A reserved word — always double-quoted below and in every query.
  "order" integer not null,
  body text not null,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keeps updated_at honest on every UPDATE without the app having to
-- remember to set it itself in each Server Action.
create or replace function set_projects_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on projects;
create trigger projects_set_updated_at
before update on projects
for each row
execute function set_projects_updated_at();

-- Postgres checks table-level GRANTs before it ever evaluates an RLS
-- policy — Supabase's Table Editor applies these automatically when you
-- create a table through the UI, but a table created via raw SQL (like
-- this file) doesn't get them for free. RLS below is the real,
-- fine-grained gate (e.g. anon still can't write anything despite this
-- grant, since no policy permits it); this is just the coarse
-- prerequisite that lets RLS run at all.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on projects to anon, authenticated;

-- Row Level Security. There are exactly two policies, not a separate
-- "authenticated can read all" one — a single `for all` policy already
-- covers select/insert/update/delete for the authenticated role, which
-- is sufficient here (not auth.uid()-pinned) because public sign-ups
-- will be turned off in the dashboard, so the authenticated role can
-- only ever be the one admin user. See docs/build-notes.md "11" for the
-- full reasoning and how to tighten this later if ever needed.
alter table projects enable row level security;

drop policy if exists "public can read published projects" on projects;
create policy "public can read published projects"
on projects for select
to anon, authenticated
using (published = true);

drop policy if exists "authenticated can manage projects" on projects;
create policy "authenticated can manage projects"
on projects for all
to authenticated
using (true)
with check (true);

-- Storage bucket for case-study screenshots. Public read (the public
-- site shows them with no login) but only the signed-in admin can
-- upload, replace or delete.
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "public can read project images" on storage.objects;
create policy "public can read project images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'project-images');

drop policy if exists "authenticated can manage project images" on storage.objects;
create policy "authenticated can manage project images"
on storage.objects for all
to authenticated
using (bucket_id = 'project-images')
with check (bucket_id = 'project-images');

-- Seed data: the two projects the live site already shows, copied
-- verbatim from content/projects/*.md so the table starts in the exact
-- state Phase 1 is already in. published = true for both, matching
-- their current live visibility.

insert into projects (
  slug, title, summary, role, stack, stack_details, status, status_note,
  start_date, live_url, repo_url, demo_video_url, cover_image, images,
  featured, "order", body, published
) values (
  'urs-payroll',
  'University of Rizal System Payroll System',
  $$A payroll system that all 10 campuses of the University of Rizal System will use to compute pay for about 1,000 faculty and staff from their schedules and attendance.$$,
  'Backend developer, now sole developer',
  array['React', 'Node.js', 'Express', 'PostgreSQL'],
  null,
  'In development',
  'Private repository',
  '2026-03',
  null,
  null,
  null,
  null,
  '[]'::jsonb,
  true,
  1,
  $$## The problem

The university's accounting office computes payroll by hand using Excel templates. The reports take a long time to finish, which delays pay, especially for part-time employees. This system is built to compute pay directly from imported schedules and attendance, replacing that manual work.

## What it does

- **Four account types with role-based access:** admin, HR, accounting and employee, each with its own screens and permissions.
- **Schedule and attendance import:** reads faculty schedules and attendance records from PDF files with a custom parser, so HR doesn't retype them.
- **Payroll computation:** matches each employee's teaching schedule against their attendance logs to compute gross pay, withholding tax and late deductions.
- **Archiving and reports:** archives payroll records monthly, re-archives a month when its attendance is edited, and saves finalized payroll reports as snapshots that can't change later.
- **Payroll history:** HR and employees can each view past payroll records.

## A hard problem I solved

Only time inside an employee's scheduled hours should count as hours worked. Late arrivals, undertime, and time logged outside the schedule must not be paid. I handled this by matching each attendance log against the employee's schedule for that day and counting only the time where the two overlap. One edge case was the day of the week: attendance is stored as timestamps with time zones (PostgreSQL's TIMESTAMPTZ), so each log's day had to be worked out in the right time zone before it could be matched against that day's schedule.

## What I learned

I started this project as a beginner in React, Node.js and PostgreSQL. It taught me to design records that must stay correct over time, like archived and finalized payroll, and to turn messy real-world input such as PDF schedules into data a program can use.$$,
  true
);

insert into projects (
  slug, title, summary, role, stack, stack_details, status, status_note,
  start_date, live_url, repo_url, demo_video_url, cover_image, images,
  featured, "order", body, published
) values (
  'wooden-bizarre',
  'Wooden Bizarre Management System',
  $$Runs a woodworking business's projects, job orders, inventory, QR attendance and client order tracking. I deployed it to an Ubuntu server and maintain it alone.$$,
  'Deployment, now sole maintainer',
  array['React', 'Node.js', 'PostgreSQL', 'Nginx'],
  $$React, Node.js, Express, PostgreSQL · Ubuntu 22.04, Nginx, PM2, Let's Encrypt$$,
  'Live',
  'Sole maintainer',
  '2026-04',
  'https://woodenbizarre.tech',
  null,
  null,
  null,
  '[]'::jsonb,
  true,
  2,
  $$## What the system does

Wooden Bizarre is a woodworking business. The system manages its projects, distributes job orders to workers, tracks inventory, summarizes profit, records worker attendance through QR codes, and lets clients track their orders.

## What I did

- **Deployed it to production** on an Ubuntu 22.04 VPS: SSH access, UFW firewall, Nginx as a reverse proxy, PM2 to keep the Node.js server running, PostgreSQL, Let's Encrypt SSL and the domain's DNS.
- **Fixed deployment problems,** including file permission errors, a failing Certbot DNS challenge, and a frontend calling the wrong API path.
- **Keep it running:** redeploy new versions, resolve Git conflicts on the server, and change the live database schema without losing the business's data.
- **Added features after taking over:** QR-code attendance for workers and client order tracking, plus a refined UI.

## A hard problem I solved

After deploying, the frontend called the API with the wrong path prefix, so its requests didn't match the routes Nginx forwards to the Node.js server. I fixed the prefix in the frontend's API settings so every request reached the backend. Fixing it meant following the whole path a request takes: from the browser, through Nginx, to the Node.js server that PM2 keeps running.

## What I learned

Running a system that a real business depends on taught me how a web app actually reaches its users, and to be careful in production. I learned to redeploy safely, resolve Git conflicts on the server, configure CORS correctly, and change the live database schema without losing the business's data.$$,
  true
);
