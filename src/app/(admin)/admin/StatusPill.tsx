// Shared by the projects list and the editor's h1 (mockup: both draw
// the same pill). Published reuses the chip tokens (same values); Draft
// gets its own `draft` background since `chip` would read as "this is
// tagged," not "this is hidden."
export default function StatusPill({ published }: { published: boolean }) {
  return (
    <span
      className={
        published
          ? "bg-chip text-chip-text flex-none rounded-full px-2.5 py-1 text-xs font-semibold"
          : "bg-draft text-muted flex-none rounded-full px-2.5 py-1 text-xs font-semibold"
      }
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}
