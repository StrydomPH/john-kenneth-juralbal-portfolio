import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";

// Server Component: one card, used by ProjectsSection for each featured
// project. Kept separate so spec 05's case study page could reuse the
// cover/stack rendering later without duplicating it.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-bg border-border flex flex-col overflow-hidden rounded-2xl border">
      <div className="bg-chip relative aspect-video">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 768px) 540px, 100vw"
            className="object-cover"
          />
        ) : (
          // No cover screenshots exist yet (see Project.coverImage) — a
          // plain placeholder box instead of a broken <Image>.
          <div aria-hidden="true" className="size-full" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="text-pill-text text-[13px] font-semibold">
          {project.status}
          {project.statusNote && ` · ${project.statusNote}`}
        </p>
        <h3 className="text-[21px] leading-[1.25] font-bold">
          {project.title}
        </h3>
        <p className="text-muted text-[15px] leading-[1.6]">
          {project.summary}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="bg-chip text-chip-text rounded-md px-2.5 py-1 text-[13px] font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* mt-auto pins this row to the card's bottom even when summaries
            are different lengths, so buttons line up across a row of
            cards (ProjectsSection's grid stretches items to equal height). */}
        <div
          className={`mt-auto grid gap-2 pt-2 ${project.liveUrl ? "grid-cols-2" : "grid-cols-1"}`}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="border-accent text-accent flex min-h-11 items-center justify-center rounded-[10px] border-[1.5px] text-center text-[15px] font-semibold"
          >
            Read case study
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-surface text-text flex min-h-11 items-center justify-center rounded-[10px] text-center text-[15px] font-semibold"
            >
              Live site
              <span aria-hidden="true">&nbsp;↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
