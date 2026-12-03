import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/lib/projects";

// Async Server Component — reading files only happens on the server
// (CLAUDE.md "Architecture rules"), and this is the only place that calls
// getProjects() for the home page.
export default async function ProjectsSection() {
  const projects = (await getProjects()).filter((p) => p.featured);

  return (
    // border-y + bg-surface, not just padding, so this section visibly
    // stands apart from About above and Skills below (04-projects-section.md
    // Part D). id stays on the <section>, matching About/Skills/Contact,
    // so scroll-mt-20 lines the band's top edge up under the sticky header.
    <section
      id="projects"
      className="border-border bg-surface scroll-mt-20 border-y"
    >
      <Container>
        <div className="flex flex-col gap-5 py-11 md:py-[88px]">
          <h2 className="text-[26px] tracking-[-0.01em] md:text-4xl">
            Projects
          </h2>
          <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
