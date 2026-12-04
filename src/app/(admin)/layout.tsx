import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// The second of the two root layouts (see (marketing)/layout.tsx) —
// deliberately bare: no public Header/nav/Footer. /admin is a private
// tool for one person, not a page anyone else ever sees, so it doesn't
// need the public site's chrome. Each admin page builds its own header
// (AdminHeader.tsx) instead.
//
// It does share the public site's ThemeProvider (and localStorage key),
// per the mockup canvas's admin page having both a light and a dark
// artboard — picking a theme on either side of the site carries over
// to the other.
//
// noindex: this area should never show up in search results — it's
// not public content, and 09-seo-accessibility-performance.md's SEO
// work was entirely about the marketing pages, not this one.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Admin · John Kenneth Juralbal",
  robots: { index: false, follow: false },
};

// Every page under here reads an auth cookie (middleware, the Supabase
// server client) or searchParams (the login error message) — genuinely
// per-visitor, not something Cache Components' static prerendering can
// help with. Opting the whole area out once here, instead of adding
// Suspense boundaries or "use cache" to pages that have nothing
// cacheable to offer in the first place.
export const instant = false;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: see (marketing)/layout.tsx — next-themes
    // sets .dark on <html> before React hydrates.
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      // No hash nav in admin, but globals.css's smooth-scroll rule is
      // global — this keeps admin route changes instant and silences
      // Next's "missing-data-scroll-behavior" dev warning here too.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-surface text-text min-h-screen font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
