import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { z } from "zod";
import type { Project } from "@/types/project";

// The single data access point (CLAUDE.md "Architecture rules"). Every
// page/component reads projects only through the two functions below, so
// Phase 2 can swap this file for Supabase calls without touching a page.
const PROJECTS_DIR = path.join(process.cwd(), "content/projects");

// Frontmatter only — `slug` comes from the file name and `body` from the
// Markdown content, not from the YAML, so there's no way for either to
// disagree with the file itself.
const frontmatterSchema = z.object({
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  stack: z.array(z.string()),
  stackDetails: z.string().optional(),
  status: z.string(),
  statusNote: z.string().optional(),
  startDate: z.string().regex(/^\d{4}-\d{2}$/, "expected YYYY-MM"),
  liveUrl: z.url().optional(),
  repoUrl: z.url().optional(),
  demoVideoUrl: z.url().optional(),
  coverImage: z.string().optional(),
  images: z
    .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
    .default([]),
  featured: z.boolean(),
  order: z.number(),
}) satisfies z.ZodType<Omit<Project, "slug" | "body">>;

// Reading directory/file contents with synchronous fs is a "predictable
// value" to Next.js 16's Cache Components (globals.css's cacheComponents
// mode, set up in spec 02) — it's prerendered automatically, unlike
// `await readFile()`, which would count as uncached data needing "use
// cache" or Suspense. That also means a new .md file shows up in dev
// without a restart.
function readProjectFile(filename: string): Project {
  const slug = filename.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, filename), "utf-8");
  const { data, content } = matter(raw);

  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    // A bad file should fail the build with a message pointing at the
    // exact file and field (04-projects-section.md "Done when": "a
    // missing required field shows a clear... build error, not a broken
    // page"), not a runtime crash on the home page.
    throw new Error(
      `content/projects/${filename}: ${z.prettifyError(parsed.error)}`,
    );
  }

  return { slug, body: content.trim(), ...parsed.data };
}

// Both functions are async even though reading these files could be
// synchronous — Phase 2 swaps the body for a database call, and keeping
// the signature async now means no page has to change later.
export async function getProjects(): Promise<Project[]> {
  const filenames = fs
    .readdirSync(PROJECTS_DIR)
    .filter((name) => name.endsWith(".md"));

  return filenames.map(readProjectFile).sort((a, b) => a.order - b.order);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}
