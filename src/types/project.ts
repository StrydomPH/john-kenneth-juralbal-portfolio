// Shape every project must fit. Phase 1 read this from Markdown files;
// Phase 2 (spec 11) reads it from Supabase's `projects` table
// (supabase/schema.sql) instead — src/lib/projects.ts validates rows
// against a Zod schema tied to this type with `satisfies`, so the two
// can't drift apart.
export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  // Supabase's row id — not in Phase 1's Markdown frontmatter, since a
  // file didn't need one; the admin edit/delete/reorder actions address
  // a project by this, not by slug (slug can change, this can't).
  id: string;
  slug: string;
  title: string;
  summary: string;
  // A short phrase for the case study's details box (05-case-study-pages.md),
  // not the card — kept short so the box's 4 columns stay even. The fuller
  // story lives in the Markdown body, not here.
  role: string;
  stack: string[];
  // Case study details box only. The card always shows `stack` as tags;
  // this fills the box's "Stack" value when the full list (including
  // infra like Nginx/PM2) is worth showing but would be too many card
  // tags. Falls back to `stack.join(", ")` when unset.
  stackDetails?: string;
  status: string;
  // Both current projects are private repos, so "status" alone ("In
  // development") doesn't say why — this fills the second half of the
  // card's status line (e.g. "Private repository", "Sole maintainer").
  // Optional because a future project's status might not need it.
  statusNote?: string;
  startDate: string;
  // Both current projects are private, so there's nothing to link yet.
  liveUrl?: string;
  repoUrl?: string;
  demoVideoUrl?: string;
  // Optional: no cover screenshots exist yet. The card falls back to a
  // plain placeholder box until this is set (see ProjectCard.tsx).
  coverImage?: string;
  images: ProjectImage[];
  featured: boolean;
  order: number;
  body: string;
  // Public pages only ever see published=true rows (src/lib/projects.ts
  // filters it before this type is even built) — it's on the type
  // anyway because the admin table has to show and toggle it.
  published: boolean;
  createdAt: string;
  updatedAt: string;
};
