"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { deleteProject } from "./actions";

// Mockup (AdminProjects.dc.html): a confirm dialog with a title quoting
// the project, a Cancel button and a solid danger Delete button — not
// the browser's plain confirm(). The native <dialog> element gives
// focus trapping, Esc-to-close and a backdrop (styled via
// dialog::backdrop in globals.css) for free, so this stays a small
// Client Component instead of a hand-rolled modal with its own focus
// management.
//
// The dialog's delete button is a real <form> (so the Server Action
// still works with JS disabled) — but the editor uses this component
// inside its own big <form>, and a <form> can't nest inside another
// one. Portaling the dialog to document.body escapes that ancestor
// entirely, which the browser's top-layer dialog rendering expects
// anyway. The mounted check avoids touching `document` during SSR.
export default function DeleteProjectButton({
  id,
  slug,
  title,
  variant = "text",
}: {
  id: string;
  slug: string;
  title: string;
  // "text": the projects list's quiet row action. "outline": the
  // editor's Delete project card, which needs a visible button, not
  // a bare word, since it's the only control in that card.
  variant?: "text" | "outline";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  // Deliberate: this is the standard SSR-safe "has hydrated" check for a
  // portal. `document` exists in the browser from the very first client
  // render, so reading it directly (no effect) would make hydration's
  // first pass disagree with the server's (document-less) output.
  // Starting false and flipping true only once mounted, in an effect,
  // is what keeps the two in sync — the one-extra-render cost this rule
  // normally warns about is the point here, not a bug.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  const dialog = (
    <dialog
      ref={dialogRef}
      aria-labelledby={`delete-${id}-title`}
      className="border-border bg-bg text-text m-auto w-full max-w-[420px] flex-col gap-3.5 rounded-2xl border p-6 open:flex"
    >
      <h2 id={`delete-${id}-title`} className="font-display mb-3.5 text-[22px]">
        Delete this project?
      </h2>
      <p className="text-muted mb-1.5 leading-relaxed">
        &ldquo;{title}&rdquo; and its screenshots will be removed from the site.
        This can&apos;t be undone.
      </p>
      <div className="mt-1.5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="border-border min-h-11 rounded-[10px] border p-3 font-semibold"
        >
          Cancel
        </button>
        <form action={deleteProject}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="slug" value={slug} />
          <button
            type="submit"
            className="bg-danger text-on-danger min-h-11 w-full rounded-[10px] p-3 font-semibold"
          >
            Delete
          </button>
        </form>
      </div>
    </dialog>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={
          variant === "outline"
            ? "border-danger text-danger min-h-11 self-start rounded-[10px] border-[1.5px] px-4 font-semibold"
            : "text-danger min-h-11 px-2 text-sm font-semibold"
        }
      >
        {variant === "outline" ? "Delete project" : "Delete"}
      </button>
      {mounted && createPortal(dialog, document.body)}
    </>
  );
}
