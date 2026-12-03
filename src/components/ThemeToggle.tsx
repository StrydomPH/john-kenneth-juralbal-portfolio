"use client";

import { useTheme } from "next-themes";

// Client Component because it needs useTheme's state and an onClick — the
// one piece of this header that actually runs in the browser.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      // Both icons render; which one is visible is decided by the dark:
      // variant below, not by reading the theme in JS. That means the
      // right icon shows on the very first paint, with no "mounted"
      // check and no flash while JS loads. No aria-label here on
      // purpose — it would override the sr-only text below, which is
      // the button's real accessible name and needs the same CSS swap.
      className="text-text hover:bg-surface flex size-11 items-center justify-center rounded-[10px]"
    >
      {/* Moon: shown in light mode, hidden once .dark is set. */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-5 dark:hidden"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
      </svg>
      {/* Sun: hidden in light mode, shown once .dark is set. */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="hidden size-5 dark:block"
      >
        <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 18a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1ZM3 11a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H3Zm16 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2ZM5.64 4.22a1 1 0 0 0-1.42 1.42l1.42 1.41a1 1 0 0 0 1.41-1.41L5.64 4.22Zm12.73 12.73a1 1 0 0 0-1.41 1.41l1.41 1.42a1 1 0 0 0 1.42-1.42l-1.42-1.41ZM18.36 4.22l-1.42 1.41a1 1 0 0 0 1.42 1.41l1.41-1.41a1 1 0 0 0-1.41-1.42ZM6.05 16.95l-1.41 1.41a1 1 0 1 0 1.41 1.42l1.41-1.42a1 1 0 0 0-1.41-1.41Z" />
      </svg>
      {/* sr-only text, also swapped by dark:, so the accessible name
          always says what the button will DO next, not the current
          theme. (display:none content is excluded from the accessible
          name computation, so hiding one span with dark: and showing the
          other is enough — no separate aria-label swap needed.) */}
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Switch to light mode</span>
    </button>
  );
}
