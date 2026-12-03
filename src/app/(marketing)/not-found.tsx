import type { Metadata } from "next";
import Link from "next/link";

// Renders for notFound() calls (an unknown project slug) and for any
// other unmatched URL, since this file sits at the app root
// (not-found.md's "Good to know").
export const metadata: Metadata = {
  title: "Page not found · John Kenneth Juralbal",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[800px] flex-col items-start gap-4 px-5 py-20">
      <h1 className="text-[32px] leading-[1.12] tracking-[-0.02em]">
        Page not found
      </h1>
      <p className="text-muted text-[17px] leading-[1.6]">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="text-accent flex min-h-11 items-center font-semibold"
      >
        ← Back to home
      </Link>
    </div>
  );
}
