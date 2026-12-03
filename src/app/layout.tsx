import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// next/font downloads and self-hosts these at build time (no request to
// Google at runtime) and exposes each as a CSS variable, which globals.css
// then maps to font-sans / font-display.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Placeholder title; spec 09 replaces this with the real SEO metadata
// (description, Open Graph image, metadataBase) once the content exists.
export const metadata: Metadata = {
  title: "John Kenneth Juralbal",
};

// Server Component by default (no "use client"): it renders on the server
// and ships no JS of its own. ThemeProvider is a Client Component, but
// wrapping children in one doesn't turn this layout into a Client
// Component too — only ThemeProvider's own code runs in the browser.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes sets the dark class on <html>
    // via an inline script before React hydrates, so the class React
    // rendered on the server (none) won't match what's already there by
    // the time it checks. Without this, React would log a false-positive
    // hydration mismatch warning for this one attribute.
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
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
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
