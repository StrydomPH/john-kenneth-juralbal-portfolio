import Link from "next/link";

// A separate not-found for this root layout (the (admin) group) — an
// unmatched /admin/* path (e.g. a bad project id typed into the edit
// URL) shouldn't fall through to the public site's styled 404, which
// lives in a different root layout with a Header/Footer this area
// doesn't have.
export default function AdminNotFound() {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-start gap-4 px-5 py-20">
      <h1 className="text-2xl font-bold">Not found</h1>
      <Link href="/admin" className="text-accent font-semibold">
        ← Back to projects
      </Link>
    </div>
  );
}
