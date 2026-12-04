"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import type { ProjectImage } from "@/types/project";

// No mockup artboard draws this (screenshots there are placeholder
// boxes) — built from patterns the site already has: the admin delete
// dialog's native <dialog> card (DeleteProjectButton.tsx) and the
// header's 44px icon buttons.
//
// Split into a provider (holds the open/closed state and the one
// <dialog>) and a trigger (wraps each server-rendered <Image> in a
// button). The case study page itself, and CaseStudyBody between the
// cover and the gallery, stay Server Components — only the click
// handling needs the browser.
type ViewerContextValue = {
  open: (index: number) => void;
};

const ViewerContext = createContext<ViewerContextValue | null>(null);

export function ScreenshotViewerProvider({
  images,
  children,
}: {
  images: ProjectImage[];
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback((i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  }, []);

  // Unlike DeleteProjectButton.tsx, no portal/mounted check is needed:
  // there's no ancestor <form> to escape here, and showModal() already
  // renders the dialog in the top layer regardless of where it sits in
  // the tree.
  const step = (delta: number) => {
    if (index === null) return;
    setIndex((index + delta + images.length) % images.length);
  };

  const current = index !== null ? images[index] : null;
  const showNav = images.length > 1;

  return (
    <ViewerContext value={{ open }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-label="Screenshot viewer"
        onClose={() => setIndex(null)}
        // Closes on a backdrop click. The card below has its own
        // padding and stops propagation, so a click anywhere on the
        // image/controls never reaches this handler.
        onClick={() => dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="border-border bg-bg m-auto w-[calc(100vw-32px)] max-w-[1200px] flex-col rounded-2xl border p-3 open:flex"
      >
        {current && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p aria-live="polite" className="text-muted text-sm font-medium">
                {images.length > 1 && index !== null
                  ? `${index + 1} / ${images.length}`
                  : null}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close"
                className="border-border bg-surface flex size-11 items-center justify-center rounded-[10px] border"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                  className="size-5"
                >
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              {showNav && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous screenshot"
                  className="border-border bg-surface absolute left-2 z-10 flex size-11 items-center justify-center rounded-[10px] border"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                    className="size-5"
                  >
                    <path
                      d="M15 18l-6-6 6-6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}

              {/* Rendered only while the dialog is open, so the large
                  version isn't downloaded until someone clicks — the
                  inline thumbnail already covers the un-opened state.
                  object-contain, not -cover: the whole screenshot
                  should be visible here, full size, not cropped. */}
              <Image
                src={current.src}
                alt={current.alt}
                width={1600}
                height={1200}
                quality={90}
                sizes="(min-width: 1232px) 1200px, 100vw"
                className="max-h-[calc(100dvh-170px)] w-auto object-contain"
              />

              {showNav && (
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next screenshot"
                  className="border-border bg-surface absolute right-2 z-10 flex size-11 items-center justify-center rounded-[10px] border"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                    className="size-5"
                  >
                    <path
                      d="M9 6l6 6-6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>

            {current.caption && (
              <p className="text-muted text-center text-sm">
                {current.caption}
              </p>
            )}
          </div>
        )}
      </dialog>
    </ViewerContext>
  );
}

export function ScreenshotTrigger({
  index,
  label,
  children,
}: {
  index: number;
  label: string;
  children: ReactNode;
}) {
  const ctx = useContext(ViewerContext);
  if (!ctx) {
    throw new Error(
      "ScreenshotTrigger must be used inside ScreenshotViewerProvider",
    );
  }

  return (
    <button
      type="button"
      onClick={() => ctx.open(index)}
      aria-label={`View larger: ${label}`}
      className="block w-full cursor-zoom-in"
    >
      {children}
    </button>
  );
}
