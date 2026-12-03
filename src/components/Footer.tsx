import Container from "@/components/Container";

// Next.js 16's Cache Components mode (next.config.ts: cacheComponents)
// refuses `new Date()` in an ordinary Server Component at build/render
// time — it would make an otherwise-static page dynamic on every
// request. "use cache" tells Next this value is safe to compute once and
// reuse: the default cache profile revalidates it every 15 minutes, so
// the year still updates itself on January 1st with no redeploy.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await CurrentYear();

  return (
    // bg-band is the same dark blue in both themes on purpose (see
    // 00-overview.md), so "Back to top" is a fixed white, not a token —
    // it never needs to flip for dark mode. border-band-border and the
    // copyright's text-band-muted are the same two mockup-only tokens
    // the spec 08 Contact section above uses, added while building it.
    <footer className="bg-band border-band-border border-t">
      <Container>
        <div className="flex flex-col gap-2 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-band-muted">
            © {year} John Kenneth L. Juralbal · Built with Next.js
          </p>
          <a
            href="#top"
            className="flex min-h-11 items-center font-semibold text-white hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
