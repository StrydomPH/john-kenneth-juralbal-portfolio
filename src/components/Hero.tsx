import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { links } from "@/data/links";

// One grid, not two layouts: every piece of content appears once in the
// DOM, and md: classes only move where it sits in the grid (col/row-start)
// rather than duplicating markup for phone vs. desktop. That keeps the
// photo as a single <Image>, so `preload` only loads it once.
export default function Hero() {
  return (
    <Container>
      <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-x-4 gap-y-5 pt-7 pb-6 md:grid-cols-[minmax(0,1fr)_280px] md:gap-x-16 md:pt-[88px] md:pb-16">
        {/* Photo: col 1/row 1 on phones, beside the pill/location; moves
            to col 2 and spans all four content rows on md:, centered
            beside the text block. `row-[1/5]` (not row-start + row-span)
            because Tailwind's row-span-* utility sets the whole
            grid-row shorthand and would silently cancel row-start-1
            depending on class order. */}
        <div className="bg-ring col-start-1 row-start-1 flex size-24 items-center justify-center rounded-full md:col-start-2 md:row-[1/5] md:size-[280px] md:self-center">
          <Image
            src="/profile.png"
            alt="Portrait of John Kenneth Juralbal"
            width={260}
            height={260}
            // `priority` is deprecated in Next.js 16 — `preload` is its
            // replacement for a known above-the-fold LCP image like this.
            preload
            sizes="(min-width: 768px) 260px, 90px"
            // object-position pulls the crop up slightly so a 2x2 ID
            // photo's face lands centered once it's cropped to a circle.
            className="border-bg size-[90px] rounded-full border-2 object-cover object-[50%_30%] md:size-[260px] md:border-4"
          />
        </div>

        {/* Pill + location: beside the photo on phones (back to the
            mockup's pairing — the full name doesn't fit on one line in
            the ~220px column next to a 96px photo at any readable size,
            so the name gets its own full-width row below instead).
            Location only exists in the mockup's phone artboard — the
            desktop one drops it, so it's md:hidden here rather than
            invented. */}
        <div className="col-start-2 row-start-1 flex flex-col items-start gap-2 md:col-start-1 md:flex-col md:items-start md:gap-2">
          <p className="bg-chip text-pill-text flex items-center gap-1.5 rounded-full px-2.5 py-[5px] text-[13px] font-semibold md:px-3 md:py-1.5 md:text-sm">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-current"
            />
            {/* Short label on phones, longer one from md: up. The hidden
                one is display:none, so it's never announced twice. */}
            <span className="md:hidden">Open to internships</span>
            <span className="hidden md:inline">
              Open to web development internships
            </span>
          </p>
          <p className="text-muted text-sm md:hidden">
            Antipolo City, Philippines
          </p>
        </div>

        {/* Name: its own full-width row on phones, sized with a fluid
            `clamp()` instead of one fixed px value — a single pinned
            size (34px, then 30px) kept being right for the one width it
            was tested at and wrapping to 2 lines on anything narrower,
            since phones in real use span a wide range (320–430px+), not
            just the project's 390px baseline. `8.7vw - 5.7px` is fit to
            this exact string at this font/tracking (measured via
            Playwright: 389.78px natural width at 34px, against
            `100vw - 40px` of nominal content width inside `Container`'s
            `px-5`), with extra margin built into the slope on top of
            that — a plain `100vw - 40px` undershot the *actual*
            available width by ~15px in testing (a classic Windows
            Chrome reserves that much for its own scrollbar, which
            `100vw` doesn't subtract; a touch-scrolled phone has no such
            reservation), so the formula is tuned to still fit one line
            even with that 15px eaten, which real phones won't do.
            Confirmed one line, no overflow, from 320px up to where it
            hits `clamp`'s 34px ceiling (~460px) — matching the mockup's
            original phone size for the larger phones in that range;
            `md:` still overrides to the fixed 60px regardless. Below
            `clamp`'s 20px floor (very old/zoomed phones) it falls back
            to wrapping rather than clipping. col-[1/3] (not col-span-2 +
            col-start-1) for the same reason as the photo's row
            placement above — col-span and col-start both touch
            grid-column and would fight each other. */}
        <h1 className="[grid-column:1/3] row-start-2 text-[clamp(20px,8.7vw_-_5.7px,34px)] leading-[1.15] font-bold tracking-[-0.02em] md:col-start-1 md:row-start-2 md:text-[60px] md:leading-[1.04]">
          John Kenneth L. Juralbal
        </h1>

        {/* Line under the name. */}
        <p className="text-muted [grid-column:1/3] row-start-3 max-w-[560px] text-[17px] leading-[1.55] md:[grid-column:1/2] md:row-start-3 md:text-xl">
          Computer Engineering student building web apps with React, Node.js and
          PostgreSQL.
        </p>

        {/* Actions: 2-col button grid + social row on phones, one
            flex-wrap row on md: (col-span back to 1, all four items in
            DOM order so no link is written twice). */}
        <div className="[grid-column:1/3] row-start-4 grid grid-cols-2 gap-x-[10px] gap-y-5 md:[grid-column:1/2] md:row-start-4 md:flex md:flex-wrap md:gap-[10px]">
          <Link
            href="#projects"
            className="bg-accent text-on-accent flex min-h-11 items-center justify-center rounded-[10px] px-2 text-center font-semibold md:px-[26px]"
          >
            View projects
          </Link>
          <a
            href={links.resume}
            className="border-border text-text flex min-h-11 items-center justify-center rounded-[10px] border-[1.5px] px-2 text-center font-semibold md:px-[26px]"
          >
            <span className="md:hidden">Resume</span>
            <span className="hidden md:inline">Download resume</span>
          </a>
          {/* Grouped in their own row on phones (col-span-2); on md: the
              grid is gone and these sit inline with the two buttons
              above via md:contents, so there's one row of four. */}
          <div className="col-span-2 flex gap-2 md:contents">
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="bg-surface text-text flex min-h-11 flex-1 items-center justify-center gap-1 rounded-[10px] px-3.5 text-sm font-medium md:flex-none md:px-[18px]"
            >
              GitHub
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="bg-surface text-text flex min-h-11 flex-1 items-center justify-center gap-1 rounded-[10px] px-3.5 text-sm font-medium md:flex-none md:px-[18px]"
            >
              LinkedIn
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
}
