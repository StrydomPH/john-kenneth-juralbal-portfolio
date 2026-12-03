import { Inter, Space_Grotesk } from "next/font/google";

// Shared by both root layouts (src/app/(marketing)/layout.tsx and
// src/app/(admin)/layout.tsx) — spec 11 split the site into two
// separate root layouts (public pages vs. the admin area, which drops
// the public nav/footer entirely), and next/font's config needs
// calling in exactly one place so neither layout can drift from the
// other's font setup.
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});
