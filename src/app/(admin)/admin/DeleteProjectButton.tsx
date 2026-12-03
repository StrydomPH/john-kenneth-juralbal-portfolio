"use client";

import { deleteProject } from "./actions";

// The one piece of the admin table that needs "use client": a real
// confirm() dialog needs a browser event handler. Everything else on
// the table (publish, reorder) is a plain Server Component <form>.
export default function DeleteProjectButton({
  id,
  slug,
  title,
}: {
  id: string;
  slug: string;
  title: string;
}) {
  return (
    <form
      action={deleteProject}
      onSubmit={(e) => {
        // 11-admin-page.md: "Ask 'Are you sure?' before deleting."
        if (!confirm(`Delete "${title}"? This can't be undone.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="slug" value={slug} />
      <button
        type="submit"
        className="text-danger min-h-11 px-2 text-sm font-semibold"
      >
        Delete
      </button>
    </form>
  );
}
