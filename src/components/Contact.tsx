import Container from "@/components/Container";
import { links } from "@/data/links";

// 08-contact.md: "Don't publish your mobile number" — this section (and
// the rest of the site) links out to email/LinkedIn/GitHub/resume only.
export default function Contact() {
  return (
    // bg-band stays the one fixed dark blue in both themes on purpose
    // (08-contact.md: "uses the dark band color in both themes, ... so
    // it closes the page clearly"), same as Footer.tsx below it.
    <section
      id="contact"
      className="bg-band scroll-mt-20 py-11 text-white md:py-[88px]"
    >
      <Container>
        <div className="flex flex-col gap-3.5">
          <h2 className="text-[26px] tracking-[-0.01em] md:text-4xl">
            Let&apos;s talk.
          </h2>
          <p className="text-band-muted max-w-[560px] text-[17px] leading-[1.6]">
            I&apos;m looking for a web development internship. The fastest way
            to reach me is by email or LinkedIn.
          </p>
          <div className="mt-2 grid max-w-[720px] grid-cols-3 gap-2.5 md:grid-cols-4">
            <a
              href={`mailto:${links.email}`}
              className="text-band-ink col-span-3 flex min-h-11 items-center justify-center rounded-[10px] bg-white px-4 py-[15px] text-center font-semibold md:col-span-1"
            >
              Email me
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="border-band-border flex min-h-11 items-center justify-center gap-1 rounded-[10px] border-[1.5px] px-1.5 py-[13px] text-center text-[15px] font-semibold"
            >
              LinkedIn
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="border-band-border flex min-h-11 items-center justify-center gap-1 rounded-[10px] border-[1.5px] px-1.5 py-[13px] text-center text-[15px] font-semibold"
            >
              GitHub
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={links.resume}
              className="border-band-border flex min-h-11 items-center justify-center rounded-[10px] border-[1.5px] px-1.5 py-[13px] text-center text-[15px] font-semibold"
            >
              Resume
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
