import Link from "next/link";
import Container from "@/components/Container";
import ThemeToggle from "@/components/ThemeToggle";
import MobileMenu from "@/components/MobileMenu";
import { navLinks } from "@/data/nav";

// Server Component: it only renders markup. The two things on this page
// that need browser state (ThemeToggle, MobileMenu) are each their own
// small Client Component instead of making the whole header one.
export default function Header() {
  return (
    <header className="border-border bg-bg sticky top-0 z-50 border-b">
      <Container>
        {/* flex-wrap lets MobileMenu's open panel (basis-full) drop onto
            its own line below this row, instead of needing separate
            markup for "menu closed" vs "menu open" layouts. */}
        <div className="flex min-h-16 flex-wrap items-center justify-between py-[10px]">
          <Link href="/" className="flex min-h-11 items-center gap-2">
            {/* rounded-[8px], not the usual button radius: matches the
                reference mockup (Portfolio Mockups canvas), which draws
                this badge at 8px while every real button on the page is
                10px. */}
            <span className="bg-accent text-on-accent flex size-8 items-center justify-center rounded-[8px] text-sm font-bold">
              JK
            </span>
            <span className="font-display text-text font-medium">
              John Kenneth
            </span>
          </Link>

          {/* md: and up: inline links + Resume button + toggle. */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            {/* rounded-[8px] per the mockup — see the note on the JK
                badge above. */}
            <a
              href="/resume.pdf"
              className="border-border text-text hover:bg-surface flex min-h-11 items-center rounded-[8px] border px-4 font-medium"
            >
              Resume
            </a>
            <ThemeToggle />
          </div>

          {/* Phones: toggle + menu button only; MobileMenu portals its
              panel into #mobile-menu-portal below when opened. */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <MobileMenu />
          </div>

          {/* A direct child of this flex-wrap row (not nested inside the
              icon div above), so MobileMenu's basis-full panel actually
              wraps onto its own line instead of being squeezed sideways
              inside a non-wrapping flex container. */}
          <div id="mobile-menu-portal" className="basis-full md:hidden" />
        </div>
      </Container>
    </header>
  );
}
