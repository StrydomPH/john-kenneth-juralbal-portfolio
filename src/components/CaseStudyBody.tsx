import Markdown from "react-markdown";

// The spec calls out one heading ("A hard problem I solved") for a
// special callout box, so the body is split into one <section> per `##`
// heading instead of rendered as one Markdown blob — that's the only way
// to give just that section its own background and border.
function splitSections(body: string) {
  return body
    .split(/^## /m)
    .filter(Boolean)
    .map((block) => {
      const newline = block.indexOf("\n");
      return {
        heading: block.slice(0, newline).trim(),
        content: block.slice(newline + 1).trim(),
      };
    });
}

// Maps Markdown elements to the mockup's exact sizes/colors. The
// Tailwind Typography plugin (`prose`) would need as many override
// classes to undo its own defaults, for no savings — this is simpler to
// read and doesn't add a plugin.
const markdownComponents = {
  p: ({ ...props }) => (
    <p className="text-muted text-[17px] leading-[1.7] md:text-lg" {...props} />
  ),
  ul: ({ ...props }) => (
    <ul
      className="text-muted flex flex-col gap-2.5 pl-5 text-[17px] leading-[1.6] md:text-lg [&>li]:list-disc"
      {...props}
    />
  ),
  strong: ({ ...props }) => <strong className="text-text" {...props} />,
  a: ({ ...props }) => (
    <a
      className="text-accent underline"
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  ),
};

export default function CaseStudyBody({ body }: { body: string }) {
  return (
    <>
      {splitSections(body).map(({ heading, content }) => (
        <section
          key={heading}
          className={
            // Exact heading match against the spec's name for this
            // section — both project files use this wording.
            heading === "A hard problem I solved"
              ? "bg-callout border-border flex flex-col gap-3 rounded-2xl border p-[22px]"
              : "flex flex-col gap-3"
          }
        >
          <h2 className="text-2xl md:text-[28px]">{heading}</h2>
          <Markdown components={markdownComponents}>{content}</Markdown>
        </section>
      ))}
    </>
  );
}
