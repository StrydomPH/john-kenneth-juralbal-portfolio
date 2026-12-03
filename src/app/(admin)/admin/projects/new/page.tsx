import type { Metadata } from "next";
import Link from "next/link";
import ProjectForm from "../../ProjectForm";
import { createProject } from "../../actions";

export const metadata: Metadata = { title: "New project · Admin" };

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-[900px] px-5 py-8">
      <Link href="/admin" className="text-muted text-sm font-medium">
        ← Back to projects
      </Link>
      <h1 className="mt-2 mb-6 text-2xl font-bold">New project</h1>
      <ProjectForm action={createProject} />
    </div>
  );
}
