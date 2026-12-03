import type { Metadata } from "next";
import "./globals.css";

// Placeholder title; spec 09 replaces this with the real SEO metadata
// (description, Open Graph image, metadataBase) once the content exists.
export const metadata: Metadata = {
  title: "John Kenneth Juralbal",
};

// Server Component by default (no "use client"): it renders on the server
// and ships no JS of its own. Spec 02 adds next/font and the theme
// provider here; neither needs client state at the layout level.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
