import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";
import { inter, spaceGrotesk } from "@/lib/fonts";
import "../globals.css";

// Description is the Hero line verbatim (docs/portfolio-content.md's
// "Hero line") — kept as a literal here, not imported from Hero.tsx,
// since that file renders it as JSX and this needs a plain string; if
// the Hero line ever changes, update both.
const description =
  "Computer Engineering student building web apps with React, Node.js and PostgreSQL.";

// metadataBase makes next/og's absolute-URL resolution (sitemap.ts,
// opengraph-image.png) correct on every Vercel deploy, not just once a
// custom domain exists — see src/lib/site.ts.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "John Kenneth Juralbal · Web Developer",
  description,
  openGraph: {
    type: "website",
    siteName: "John Kenneth Juralbal",
    title: "John Kenneth Juralbal · Web Developer",
    description,
    url: "/",
  },
};

// One of two root layouts (spec 11 split the site: the (admin) group
// has its own, with no public nav/footer — Next.js's supported
// "multiple root layouts" pattern for exactly this case). Each renders
// its own <html>/<body>, so moving this file into (marketing) didn't
// change anything public pages do.
//
// Server Component by default (no "use client"): it renders on the server
// and ships no JS of its own. ThemeProvider is a Client Component, but
// wrapping children in one doesn't turn this layout into a Client
// Component too — only ThemeProvider's own code runs in the browser.
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes sets the dark class on <html>
    // via an inline script before React hydrates, so the class React
    // rendered on the server (none) won't match what's already there by
    // the time it checks. Without this, React would log a false-positive
    // hydration mismatch warning for this one attribute.
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      // The nav links are /#section anchors (globals.css turns on
      // scroll-behavior: smooth). This tells Next's router the smooth
      // scroll is intentional, so it only applies to same-page hash
      // changes — a real route change (e.g. back from a case study)
      // still jumps instantly instead of animating. Also silences
      // Next's "missing-data-scroll-behavior" dev warning.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-bg text-text flex min-h-screen flex-col font-sans antialiased">
        {/* attribute="class" + enableSystem: toggling writes/removes the
            .dark class globals.css's @custom-variant reads, and starts
            from the visitor's device setting until they pick one
            themselves (next-themes remembers that choice in
            localStorage). disableTransitionOnChange stops every
            color-transition CSS rule from firing at once on toggle. */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* 09-seo-accessibility-performance.md's keyboard requirement:
              the sticky header has several tab stops before any real
              content. sr-only until focused, so sighted mouse users
              never see it; Tab from the address bar reveals it first. */}
          <a
            href="#main"
            className="bg-accent text-on-accent sr-only flex rounded-[10px] px-4 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:min-h-11 focus:items-center"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
