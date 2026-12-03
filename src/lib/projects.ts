import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { createClient as createServerClient } from "@/lib/supabase/server";
import type { Project } from "@/types/project";

// Public reads (getProjects, getProjectBySlug, getPublishedSlugs) only
// ever need published rows and never care who's asking — using this
// stateless, cookie-free client instead of the cookie-aware server one
// keeps "/" and "/projects/[slug]" fully static (Cache Components
// prerenders them, same as Phase 1's Markdown-backed version did).
// Touching cookies() at all forces a route dynamic even for an
// anonymous visitor with no session to read — confirmed by `npm run
// build` failing on "/" until this split existed.
function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}

// The single data access point (CLAUDE.md "Architecture rules"). Every
// page/component reads projects only through the functions below —
// nothing else touches the `projects` table directly. Phase 1 read
// Markdown files here; Phase 2 (spec 11) reads Supabase instead, with
// the same public function names/signatures so no page importing them
// had to change.

// Validates a raw DB row (snake_case) before it's trusted as a Project.
// Mirrors supabase/schema.sql's columns, not Project's camelCase names.
const projectRowSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  stack: z.array(z.string()),
  stack_details: z.string().nullable(),
  status: z.string(),
  status_note: z.string().nullable(),
  start_date: z.string().regex(/^\d{4}-\d{2}$/, "expected YYYY-MM"),
  live_url: z.url().nullable(),
  repo_url: z.url().nullable(),
  demo_video_url: z.url().nullable(),
  cover_image: z.string().nullable(),
  images: z
    .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
    .default([]),
  featured: z.boolean(),
  order: z.number(),
  body: z.string(),
  published: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});

function rowToProject(row: z.infer<typeof projectRowSchema>): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    role: row.role,
    stack: row.stack,
    stackDetails: row.stack_details ?? undefined,
    status: row.status,
    statusNote: row.status_note ?? undefined,
    startDate: row.start_date,
    liveUrl: row.live_url ?? undefined,
    repoUrl: row.repo_url ?? undefined,
    demoVideoUrl: row.demo_video_url ?? undefined,
    coverImage: row.cover_image ?? undefined,
    images: row.images,
    featured: row.featured,
    order: row.order,
    body: row.body,
    published: row.published,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// A bad row should fail loudly with the exact field, same spirit as
// Phase 1's "a missing required field shows a clear build error, not a
// broken page" (04-projects-section.md). Public pages now fetch at
// request time (not build time), so this throws into that request
// instead of the build — still loud, just not a build failure anymore.
function parseRows(rows: unknown[]): Project[] {
  return rows.map((row, i) => {
    const parsed = projectRowSchema.safeParse(row);
    if (!parsed.success) {
      throw new Error(
        `projects table, row ${i}: ${z.prettifyError(parsed.error)}`,
      );
    }
    return rowToProject(parsed.data);
  });
}

// Public: every page that isn't under /admin calls these two. RLS
// (supabase/schema.sql) already refuses unpublished rows to anyone who
// isn't signed in, but filtering by `published` here too means these
// two functions behave identically even if a policy ever changed —
// defense in depth, not reliance on RLS alone.
export async function getProjects(): Promise<Project[]> {
  // supabase-js's REST calls are a plain, un-cached fetch() under the
  // hood — Cache Components (next.config.ts) treats that as dynamic,
  // runtime data unless told otherwise, the same way Footer.tsx's
  // CurrentYear() already had to opt a timestamp read in. revalidatePath
  // in every admin write action (src/app/(admin)/admin/actions.ts) is
  // what makes a saved change show up immediately despite this.
  "use cache";
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("order");

  if (error) throw new Error(`getProjects: ${error.message}`);
  return parseRows(data ?? []);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) throw new Error(`getProjectBySlug: ${error.message}`);
  if (!data) return null;
  return parseRows([data])[0];
}

// Admin-only: every project regardless of `published`, for the admin
// table and edit form. Safe to call from anywhere (an unauthenticated
// caller just gets the published-only rows back, per RLS), but only
// src/app/(admin) routes actually call these two.
export async function getAllProjectsAdmin(): Promise<Project[]> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("order");

  if (error) throw new Error(`getAllProjectsAdmin: ${error.message}`);
  return parseRows(data ?? []);
}

// Used by generateStaticParams (src/app/(marketing)/projects/[slug]/
// page.tsx), which runs at build time with no incoming request — the
// public client (no cookies touched) is required there, not just
// preferred, but it's the same reasoning as getProjects() above.
export async function getPublishedSlugs(): Promise<string[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("slug")
    .eq("published", true);

  if (error) throw new Error(`getPublishedSlugs: ${error.message}`);
  return (data ?? []).map((row) => row.slug as string);
}

export async function getProjectByIdAdmin(id: string): Promise<Project | null> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`getProjectByIdAdmin: ${error.message}`);
  if (!data) return null;
  return parseRows([data])[0];
}
