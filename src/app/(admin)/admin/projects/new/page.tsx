import type { Metadata } from "next";
import Link from "next/link";
import AdminHeader from "../../AdminHeader";
import StatusPill from "../../StatusPill";
import ProjectForm from "../../ProjectForm";
import { createProject } from "../../actions";

export const metadata: Metadata = { title: "New project · Admin" };

export default function NewProjectPage() {
  return (
    <div className="bg-surface min-h-screen">
      <AdminHeader viewHref="/" viewLabel="View site" />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-3 md:px-6 md:py-6">
        <Link
          href="/admin"
          className="text-muted min-h-11 w-fit content-center text-[15px] font-medium"
        >
          ← All projects
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="font-display text-[26px] tracking-tight md:text-[32px]">
            New project
          </h1>
          <StatusPill published={false} />
        </div>
        <ProjectForm action={createProject} />
      </main>
    </div>
  );
}
