import type { Metadata } from "next";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// The second of the two root layouts (see (marketing)/layout.tsx) —
// deliberately bare: no Header, no public nav, no Footer, no theme
// toggle. /admin is a private tool for one person, not a page anyone
// else ever sees, so it doesn't need the public site's chrome. Pages
// under here add their own "Signed in as ___ · Sign out" line instead.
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-bg text-text min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
