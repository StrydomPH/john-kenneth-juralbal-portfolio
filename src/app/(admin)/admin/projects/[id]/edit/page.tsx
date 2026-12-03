import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectByIdAdmin } from "@/lib/projects";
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
    <div className="mx-auto max-w-[900px] px-5 py-8">
      <Link href="/admin" className="text-muted text-sm font-medium">
        ← Back to projects
      </Link>
      <h1 className="mt-2 mb-6 text-2xl font-bold">Edit {project.title}</h1>
      <ProjectForm
        project={project}
        action={updateProject.bind(null, project.id)}
      />
    </div>
  );
}
