import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjectsAdmin } from "@/lib/projects";
import { togglePublished, reorderProject } from "./actions";
import AdminHeader from "./AdminHeader";
import DeleteProjectButton from "./DeleteProjectButton";
import StatusPill from "./StatusPill";

export const metadata: Metadata = { title: "Projects · Admin" };

// Mockup: AdminProjects.dc.html / AdminProjectsDesktop.dc.html — one
// set of rows, drawn as cards below `md:` and as a table at `md:` and
// up, both built from the same `projects` list rather than two
// separate queries.
export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const sp = await searchParams;
  const justSaved = sp.saved === "1";
  const projects = await getAllProjectsAdmin();
  const publishedCount = projects.filter((p) => p.published).length;

  return (
    <div className="bg-surface relative min-h-screen">
      <AdminHeader viewHref="/" viewLabel="View site" />

      <main className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-6 md:px-6 md:py-10">
        <div className="flex flex-wrap items-end justify-between gap-3.5">
          <div>
            <h1 className="font-display text-[28px] tracking-tight md:text-[34px]">
              Projects
            </h1>
            <p className="text-muted mt-1.5 text-[15px]">
              {publishedCount} published · {projects.length - publishedCount}{" "}
              draft
            </p>
          </div>
          <Link
            href="/admin/projects/new"
            className="bg-accent text-on-accent min-h-11 flex-1 content-center rounded-[10px] px-[18px] py-3 text-center font-semibold md:flex-none"
          >
            + New project
          </Link>
        </div>

        {projects.length === 0 && (
          <p className="text-muted border-border rounded-2xl border p-5 text-sm">
            No projects yet.
          </p>
        )}

        {/* Phone: a stack of cards. */}
        <div className="flex flex-col gap-3 md:hidden">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="border-border bg-bg flex flex-col gap-3 rounded-2xl border p-3.5"
            >
              <div className="flex items-center gap-3">
                <Thumbnail src={project.coverImage} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] leading-tight font-semibold">
                    {project.title}
                  </p>
                  <p className="text-muted mt-1 text-[13px]">
                    /projects/{project.slug} · #{i + 1}
                  </p>
                </div>
                <StatusPill published={project.published} />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={`/admin/projects/${project.id}/edit`}
                  className="border-accent text-accent min-h-11 content-center rounded-[10px] border-[1.5px] px-2 text-center text-sm font-semibold"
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
                    className="border-border bg-surface min-h-11 w-full rounded-[10px] border px-2 text-sm font-semibold"
                  >
                    {project.published ? "Unpublish" : "Publish"}
                  </button>
                </form>
              </div>

              <div className="flex items-center gap-2">
                <ReorderButton
                  id={project.id}
                  direction="up"
                  disabled={i === 0}
                  label={`Move ${project.title} up`}
                />
                <ReorderButton
                  id={project.id}
                  direction="down"
                  disabled={i === projects.length - 1}
                  label={`Move ${project.title} down`}
                />
                <div className="ml-auto">
                  <DeleteProjectButton
                    id={project.id}
                    slug={project.slug}
                    title={project.title}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop: a table. */}
        {projects.length > 0 && (
          <div className="border-border bg-bg hidden overflow-hidden rounded-2xl border md:block">
            <div className="text-muted border-border grid grid-cols-[3fr_2fr_120px_110px_300px] gap-4 border-b px-5 py-3 text-xs font-semibold tracking-wide uppercase">
              <span>Project</span>
              <span>Address</span>
              <span>Status</span>
              <span>Order</span>
              <span className="text-right">Actions</span>
            </div>
            {projects.map((project, i) => (
              <div
                key={project.id}
                className="border-border grid grid-cols-[3fr_2fr_120px_110px_300px] items-center gap-4 border-b px-5 py-3.5 last:border-b-0"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <Thumbnail src={project.coverImage} size="desktop" />
                  <span className="truncate font-semibold">
                    {project.title}
                  </span>
                </div>
                <span className="text-muted truncate text-sm">
                  /projects/{project.slug}
                </span>
                <div className="justify-self-start">
                  <StatusPill published={project.published} />
                </div>
                <div className="flex gap-1.5">
                  <ReorderButton
                    id={project.id}
                    direction="up"
                    disabled={i === 0}
                    label={`Move ${project.title} up`}
                    size="desktop"
                  />
                  <ReorderButton
                    id={project.id}
                    direction="down"
                    disabled={i === projects.length - 1}
                    label={`Move ${project.title} down`}
                    size="desktop"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/admin/projects/${project.id}/edit`}
                    className="border-accent text-accent min-h-11 content-center rounded-[10px] border-[1.5px] px-3.5 text-sm font-semibold"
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
                      className="border-border bg-surface min-h-11 rounded-[10px] border px-3.5 text-sm font-semibold"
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
              </div>
            ))}
          </div>
        )}

        <p className="text-muted text-sm leading-relaxed">
          Only published projects appear on the site, in this order. Changes go
          live as soon as you save.
        </p>
      </main>

      {justSaved && (
        <div
          role="status"
          className="bg-text text-bg fixed top-[76px] left-1/2 w-max max-w-[calc(100%-40px)] -translate-x-1/2 rounded-[10px] px-4 py-3 text-sm font-medium"
        >
          Saved. The live site updates in a few seconds.
        </div>
      )}
    </div>
  );
}

function Thumbnail({
  src,
  size = "phone",
}: {
  src?: string;
  size?: "phone" | "desktop";
}) {
  const dims = size === "phone" ? "size-12 w-16" : "h-11 w-16";
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- admin-only table thumbnail, same reasoning as ProjectForm.tsx's previews.
      <img
        src={src}
        alt=""
        className={`${dims} flex-none rounded-lg object-cover`}
      />
    );
  }
  return <div className={`${dims} bg-shot flex-none rounded-lg`} />;
}

function ReorderButton({
  id,
  direction,
  disabled,
  label,
  size = "phone",
}: {
  id: string;
  direction: "up" | "down";
  disabled: boolean;
  label: string;
  size?: "phone" | "desktop";
}) {
  const dims = size === "phone" ? "size-11" : "size-10";
  return (
    <form action={reorderProject}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="direction" value={direction} />
      <button
        type="submit"
        disabled={disabled}
        aria-label={label}
        className={`border-border bg-bg text-text flex ${dims} items-center justify-center rounded-[10px] border disabled:opacity-40`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {direction === "up" ? (
            <path d="M12 19V5M5 12l7-7 7 7" />
          ) : (
            <path d="M12 5v14M5 12l7 7 7-7" />
          )}
        </svg>
      </button>
    </form>
  );
}
