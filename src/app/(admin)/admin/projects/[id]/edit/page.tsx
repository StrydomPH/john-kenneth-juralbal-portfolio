import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectByIdAdmin } from "@/lib/projects";
import AdminHeader from "../../../AdminHeader";
import StatusPill from "../../../StatusPill";
import ProjectForm from "../../../ProjectForm";
import { updateProject } from "../../../actions";

export const metadata: Metadata = { title: "Edit project · Admin" };

export default async function EditProjectPage({
  params,
}: PageProps<"/admin/projects/[id]/edit">) {
  const { id } = await params;
  const project = await getProjectByIdAdmin(id);
  if (!project) notFound();

  return (
    <div className="bg-surface min-h-screen">
      <AdminHeader
        viewHref={`/projects/${project.slug}`}
        viewLabel="View page"
      />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-3 md:px-6 md:py-6">
        <Link
          href="/admin"
          className="text-muted min-h-11 w-fit content-center text-[15px] font-medium"
        >
          ← All projects
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="font-display text-[26px] tracking-tight md:text-[32px]">
            Edit project
          </h1>
          <StatusPill published={project.published} />
        </div>
        <ProjectForm
          project={project}
          action={updateProject.bind(null, project.id)}
        />
      </main>
    </div>
  );
}
