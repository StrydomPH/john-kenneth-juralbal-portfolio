import ThemeToggle from "@/components/ThemeToggle";
import { signOut } from "./actions";

// Shared by the projects list and the editor (mockup canvas: both
// artboards draw the same header). `viewHref`/`viewLabel` differ per
// page — the list links out to the live site, the editor links to the
// page it's editing — so they're props instead of a hardcoded link.
export default function AdminHeader({
  viewHref,
  viewLabel = "View site",
}: {
  viewHref: string;
  viewLabel?: string;
}) {
  return (
    <header className="bg-bg border-border border-b">
      <div className="mx-auto flex min-h-[60px] max-w-[1200px] items-center justify-between gap-3 px-5 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="bg-accent text-on-accent font-display flex size-8 items-center justify-center rounded-lg text-sm font-bold">
            JK
          </span>
          <span className="font-display text-base font-bold">Admin</span>
        </div>
        <div className="flex items-center gap-1">
          <a
            href={viewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted min-h-11 content-center px-2.5 text-sm font-medium"
          >
            {viewLabel} ↗
          </a>
          <ThemeToggle />
          <form action={signOut}>
            <button
              type="submit"
              className="border-border min-h-11 rounded-[10px] border px-3 text-sm font-medium"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
