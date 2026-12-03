import Container from "@/components/Container";
import { facts } from "@/data/facts";

// Directly under the hero, not its own <section> — the spec treats it as
// part of the first screen, not a separate landmark with its own heading.
export default function FactsStrip() {
  return (
    <Container>
      <div className="pb-2 md:pb-6">
        {/* Always 3 columns, every screen size (spec: "don't let the third
            item drop to its own row") — grid-cols-3 has no responsive
            override, unlike most of the rest of the site. */}
        <ul className="border-border bg-surface grid grid-cols-3 rounded-[14px] border">
          {facts.map((fact) => (
            <li
              key={fact.label}
              // not-first:border-l draws the two dividers (before items 2
              // and 3) without a conditional className per index.
              className="border-border min-w-0 px-3 py-3.5 not-first:border-l md:px-7 md:py-6"
            >
              <p className="font-display text-accent-strong text-2xl leading-[1.1] font-bold md:text-[34px]">
                {fact.value}
              </p>
              <p className="text-muted mt-1.5 text-[12.5px] leading-[1.35] md:text-[15px]">
                {fact.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
