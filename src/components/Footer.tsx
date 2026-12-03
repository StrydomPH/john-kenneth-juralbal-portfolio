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
    // 00-overview.md), so the text color is a fixed white, not a token —
    // it never needs to flip for dark mode.
    <footer className="bg-band text-white">
      <Container>
        <div className="flex flex-col gap-2 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {year} John Kenneth L. Juralbal · Built with Next.js</p>
          <a href="#top" className="hover:underline">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
