import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjectsAdmin } from "@/lib/projects";
import { signOut, togglePublished, reorderProject } from "./actions";
import DeleteProjectButton from "./DeleteProjectButton";

export const metadata: Metadata = { title: "Projects · Admin" };

// 11-admin-page.md: "a table of all projects (published or not), with
// Edit, Publish/Unpublish and Delete buttons, and up/down buttons to
// change order." getAllProjectsAdmin() (src/lib/projects.ts) is what
// makes this see unpublished rows too, unlike the public site's
// getProjects().
export default async function AdminPage() {
  const projects = await getAllProjectsAdmin();

  return (
    <div className="mx-auto max-w-[900px] px-5 py-8">
      <div className="flex items-center justify-between gap-4 pb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <form action={signOut}>
          <button
            type="submit"
            className="border-border min-h-11 rounded-[10px] border px-3 text-sm font-medium"
          >
            Sign out
          </button>
        </form>
      </div>

      <Link
        href="/admin/projects/new"
        className="bg-accent text-on-accent mb-6 inline-flex min-h-11 items-center rounded-[10px] px-4 font-semibold"
      >
        + New project
      </Link>

      <div className="border-border divide-border divide-y rounded-[10px] border">
        {projects.length === 0 && (
          <p className="text-muted p-5 text-sm">No projects yet.</p>
        )}
        {projects.map((project, i) => (
          <div key={project.id} className="flex items-center gap-3 p-4">
            <div className="flex flex-col">
              <form action={reorderProject}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="direction" value="up" />
                <button
                  type="submit"
                  disabled={i === 0}
                  aria-label={`Move ${project.title} up`}
                  className="text-muted disabled:opacity-30"
                >
                  ▲
                </button>
              </form>
              <form action={reorderProject}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="direction" value="down" />
                <button
                  type="submit"
                  disabled={i === projects.length - 1}
                  aria-label={`Move ${project.title} down`}
                  className="text-muted disabled:opacity-30"
                >
                  ▼
                </button>
              </form>
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{project.title}</p>
              <p className="text-muted text-sm">
                {project.slug} · {project.published ? "Published" : "Hidden"}
              </p>
            </div>

            <Link
              href={`/admin/projects/${project.id}/edit`}
              className="text-accent min-h-11 content-center px-1 text-sm font-semibold"
            >
              Edit
            </Link>

            <form action={togglePublished}>
              <input type="hidden" name="id" value={project.id} />
              <input type="hidden" name="slug" value={project.slug} />
              <input
                type="hidden"
                name="published"
                value={String(project.published)}
              />
              <button
                type="submit"
                className="border-border min-h-11 rounded-[10px] border px-3 text-sm font-medium"
              >
                {project.published ? "Unpublish" : "Publish"}
              </button>
            </form>

            <DeleteProjectButton
              id={project.id}
              slug={project.slug}
              title={project.title}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
