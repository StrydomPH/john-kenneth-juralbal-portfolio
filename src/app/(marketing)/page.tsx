import Hero from "@/components/Hero";
import FactsStrip from "@/components/FactsStrip";
import About from "@/components/About";
import ProjectsSection from "@/components/ProjectsSection";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <About />
      <ProjectsSection />
      <Skills />
      <Contact />
    </>
  );
}
