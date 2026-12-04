"use server";

import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  formDataToProjectInput,
  projectFormSchema,
} from "@/lib/validation/project";

// Every action below starts by re-checking the user, even though
// middleware.ts already redirected signed-out visitors away from the
// *page*. 11-admin-page.md: "Never trust the page alone" — a request
// aimed straight at a Server Action's endpoint skips middleware's page
// navigation entirely, so this is the real gate, not a formality.
// RLS (supabase/schema.sql) is the third and last layer: even if this
// check were somehow bypassed, an unauthenticated write is refused by
// the database itself.
async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  return supabase;
}

// Revalidates every page a project's data can appear on — the home
// page's grid, its own case study, and the admin table itself — so a
// save shows up immediately instead of waiting for the next natural
// revalidation (11-admin-page.md: "refresh the public pages with
// revalidatePath() so changes show right away").
function revalidateProjectPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/admin");
  if (slug) revalidatePath(`/projects/${slug}`);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

type FormState = { error?: string };

export async function createProject(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireUser();

  const parsed = projectFormSchema.safeParse(formDataToProjectInput(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid form data" };
  }
  const v = parsed.data;

  const { error } = await supabase.from("projects").insert({
    slug: v.slug,
    title: v.title,
    summary: v.summary,
    role: v.role,
    stack: v.stack,
    stack_details: v.stackDetails || null,
    status: v.status,
    status_note: v.statusNote || null,
    start_date: v.startDate,
    live_url: v.liveUrl || null,
    repo_url: v.repoUrl || null,
    demo_video_url: v.demoVideoUrl || null,
    cover_image: v.coverImage || null,
    images: v.images,
    featured: v.featured,
    order: v.order,
    body: v.body,
    published: v.published,
  });

  if (error) {
    // Postgres unique_violation on the slug column — the one write
    // error worth a specific message, since it's the one a real user
    // of this form can actually act on.
    if (error.code === "23505") {
      return { error: "That slug is already used by another project." };
    }
    return { error: error.message };
  }

  revalidateProjectPages(v.slug);
  redirect("/admin?saved=1");
}

export async function updateProject(
  id: string,
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireUser();

  const parsed = projectFormSchema.safeParse(formDataToProjectInput(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid form data" };
  }
  const v = parsed.data;

  const { error } = await supabase
    .from("projects")
    .update({
      slug: v.slug,
      title: v.title,
      summary: v.summary,
      role: v.role,
      stack: v.stack,
      stack_details: v.stackDetails || null,
      status: v.status,
      status_note: v.statusNote || null,
      start_date: v.startDate,
      live_url: v.liveUrl || null,
      repo_url: v.repoUrl || null,
      demo_video_url: v.demoVideoUrl || null,
      cover_image: v.coverImage || null,
      images: v.images,
      featured: v.featured,
      order: v.order,
      body: v.body,
      published: v.published,
    })
    .eq("id", id);

  if (error) {
    if (error.code === "23505") {
      return { error: "That slug is already used by another project." };
    }
    return { error: error.message };
  }

  revalidateProjectPages(v.slug);
  redirect("/admin?saved=1");
}

// Also reachable from the editor's own Delete project card
// (ProjectForm.tsx), not just the list — so this redirects itself,
// instead of leaving the editor page to render a now-missing project.
export async function deleteProject(formData: FormData) {
  const supabase = await requireUser();
  const id = formData.get("id");
  const slug = formData.get("slug");
  if (typeof id !== "string") throw new Error("Missing id");

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidateProjectPages(typeof slug === "string" ? slug : undefined);
  redirect("/admin");
}

export async function togglePublished(formData: FormData) {
  const supabase = await requireUser();
  const id = formData.get("id");
  const slug = formData.get("slug");
  const published = formData.get("published") === "true";
  if (typeof id !== "string") throw new Error("Missing id");

  const { error } = await supabase
    .from("projects")
    .update({ published: !published })
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidateProjectPages(typeof slug === "string" ? slug : undefined);
}

// Swaps `order` with whichever neighbor is adjacent in the admin's own
// list ordering. Two sequential updates, not one atomic transaction —
// supabase-js doesn't expose multi-statement transactions from the
// client, and the risk window (one admin, never two concurrent edits)
// doesn't justify a Postgres function just for this.
export async function reorderProject(formData: FormData) {
  const supabase = await requireUser();
  const id = formData.get("id");
  const direction = formData.get("direction");
  if (typeof id !== "string") throw new Error("Missing id");
  if (direction !== "up" && direction !== "down") {
    throw new Error("Missing direction");
  }

  const { data: all, error: fetchError } = await supabase
    .from("projects")
    .select("id, order")
    .order("order");
  if (fetchError) throw new Error(fetchError.message);

  const index = (all ?? []).findIndex((p) => p.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= (all ?? []).length) return;

  const current = all![index];
  const neighbor = all![swapIndex];

  const { error: e1 } = await supabase
    .from("projects")
    .update({ order: neighbor.order })
    .eq("id", current.id);
  if (e1) throw new Error(e1.message);

  const { error: e2 } = await supabase
    .from("projects")
    .update({ order: current.order })
    .eq("id", neighbor.id);
  if (e2) throw new Error(e2.message);

  revalidatePath("/");
  revalidatePath("/admin");
}

// Used by ProjectForm.tsx's cover-image / screenshot upload buttons —
// called directly from a Client Component (not via a <form action>),
// which Server Actions support natively: the browser calls this over
// Next's RPC endpoint and gets the public URL back as a normal
// function return value.
export async function uploadProjectImage(formData: FormData) {
  const supabase = await requireUser();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "No file selected" };
  }

  const ext = file.name.split(".").pop() || "png";
  const path = `${randomUUID()}.${ext}`;

  const { error } = await supabase.storage
    .from("project-images")
    .upload(path, file, { contentType: file.type });
  if (error) return { error: error.message };

  const {
    data: { publicUrl },
  } = supabase.storage.from("project-images").getPublicUrl(path);

  return { url: publicUrl };
}
