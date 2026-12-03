import { z } from "zod";

// What the New/Edit project form submits, before it's written to
// Supabase — 11-admin-page.md: "Validate the form data before saving.
// The Zod library works well with TypeScript." Field rules mirror
// src/lib/projects.ts's projectRowSchema (same shape the DB enforces),
// plus form-only rules a column constraint can't express (slug's
// character set — the DB only enforces uniqueness, not shape).
export const projectFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Required")
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Lowercase letters, numbers and hyphens only (e.g. my-project)",
    ),
  title: z.string().trim().min(1, "Required"),
  summary: z.string().trim().min(1, "Required"),
  role: z.string().trim().min(1, "Required"),
  // Submitted as one comma-separated field (ProjectForm.tsx) — simpler
  // than a tag editor, and this is a form only one person will ever use.
  stack: z
    .string()
    .trim()
    .min(1, "Required")
    .transform((v) =>
      v
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  stackDetails: z.string().trim().optional(),
  status: z.string().trim().min(1, "Required"),
  statusNote: z.string().trim().optional(),
  startDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}$/, "Expected YYYY-MM"),
  liveUrl: z.union([z.url(), z.literal("")]).optional(),
  repoUrl: z.union([z.url(), z.literal("")]).optional(),
  demoVideoUrl: z.union([z.url(), z.literal("")]).optional(),
  coverImage: z.string().trim().optional(),
  // Serialized to JSON by ProjectForm.tsx before submit (an array field
  // has no native FormData representation) and parsed back out here.
  images: z.string().transform((v, ctx) => {
    try {
      return z
        .array(
          z.object({ src: z.string(), alt: z.string(), caption: z.string() }),
        )
        .parse(JSON.parse(v));
    } catch {
      ctx.addIssue({ code: "custom", message: "Invalid images data" });
      return z.NEVER;
    }
  }),
  featured: z.boolean(),
  published: z.boolean(),
  order: z.coerce.number().int(),
  body: z.string().trim().min(1, "Required"),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

// FormData only ever gives strings (checkboxes: present = "on"/absent),
// so every action handling a submit runs the raw entries through this
// first, then projectFormSchema.
export function formDataToProjectInput(formData: FormData) {
  return {
    slug: formData.get("slug"),
    title: formData.get("title"),
    summary: formData.get("summary"),
    role: formData.get("role"),
    stack: formData.get("stack"),
    stackDetails: formData.get("stackDetails"),
    status: formData.get("status"),
    statusNote: formData.get("statusNote"),
    startDate: formData.get("startDate"),
    liveUrl: formData.get("liveUrl"),
    repoUrl: formData.get("repoUrl"),
    demoVideoUrl: formData.get("demoVideoUrl"),
    coverImage: formData.get("coverImage"),
    images: formData.get("images") || "[]",
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    order: formData.get("order"),
    body: formData.get("body"),
  };
}
