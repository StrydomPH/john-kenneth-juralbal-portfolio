// Server Component — no client JS needed. Both images always render;
// dark:hidden / hidden dark:block (same pattern as ThemeToggle.tsx's
// moon/sun icons) picks the right one on the very first paint, with no
// flash and no "mounted" check.
//
// Plain <img>, not next/image: the optimizer can't transform SVGs
// without enabling dangerouslyAllowSVG, and there's nothing to gain
// from optimizing a vector file this small anyway.
//
// alt="" on both: decorative in every place this is used (the public
// header, the admin header, the admin login page) — adjacent text
// ("John Kenneth", "Admin", "Admin sign in") already carries the
// meaning, so an img description would only repeat it.
export default function Logo({ size = 32 }: { size?: 32 | 40 }) {
  // Written as literal "size-8"/"size-10" strings (not interpolated),
  // so Tailwind's class scanner can find them.
  const box = size === 40 ? "size-10" : "size-8";

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- see file comment above */}
      <img
        src="/images/logo/logo.svg"
        alt=""
        width={size}
        height={size}
        className={`${box} dark:hidden`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- see file comment above */}
      <img
        src="/images/logo/logo-dark-bg.svg"
        alt=""
        width={size}
        height={size}
        className={`${box} hidden dark:block`}
      />
    </>
  );
}
