import Container from "@/components/Container";
import Hero from "@/components/Hero";
import FactsStrip from "@/components/FactsStrip";
import About from "@/components/About";
import ProjectsSection from "@/components/ProjectsSection";

// Section stub for a spec that hasn't been built yet (07-08 fill these
// in). scroll-mt-20 keeps the sticky header from covering a section's
// heading when a nav link jumps straight to its id.
function Placeholder({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} className="scroll-mt-20 py-11 md:py-[88px]">
      <Container>
        <h2>{title}</h2>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <About />
      <ProjectsSection />
      <Placeholder id="skills" title="Skills" />
      <Placeholder id="contact" title="Let's talk." />
    </>
  );
}
