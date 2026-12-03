"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { navLinks } from "@/data/nav";

// Client Component: it's the only piece of the header with state (open/
// closed) and keyboard/click handlers. Header itself stays a Server
// Component and just renders this.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Header renders #mobile-menu-portal as a direct child of its
  // flex-wrap row, outside the small icon-only div this button lives
  // in. Portaling the panel there — instead of rendering it as this
  // component's own child — is what lets basis-full actually push it
  // onto its own full-width line below the header, rather than being
  // squeezed sideways next to the theme toggle. A lazy useState
  // initializer (not an effect) reads it: that node is static, already
  // part of the server-rendered HTML by the time this component mounts
  // on the client, so there's nothing to "synchronize" later — an
  // effect that calls setState here would just cause an extra,
  // avoidable render.
  const [portalTarget] = useState<HTMLElement | null>(() =>
    typeof document === "undefined"
      ? null
      : document.getElementById("mobile-menu-portal"),
  );

  // Escape closes the menu and returns focus to the button that opened
  // it — the spec's keyboard requirement. A plain onClick on the links
  // wouldn't catch Escape, so this needs its own listener.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        className="text-text hover:bg-surface flex size-11 items-center justify-center rounded-[10px] md:hidden"
      >
        {/* Three lines, turning into an X — one icon, redrawn by the
            open state, rather than two icons swapped like the theme
            toggle. The theme toggle can't know the answer at mount
            (React vs. CSS would fight); this one already has it in
            React state. */}
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
          {open ? (
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              fill="none"
            />
          )}
        </svg>
      </button>

      {open &&
        portalTarget &&
        createPortal(
          <div id="mobile-menu-panel" className="border-border border-t">
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href} className="border-border border-b">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-text flex min-h-11 items-center px-5 py-3 text-lg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="px-5 py-4">
              <a
                href="/resume.pdf"
                onClick={() => setOpen(false)}
                className="bg-accent text-on-accent flex min-h-11 w-full items-center justify-center rounded-[10px] px-5 font-medium"
              >
                Download resume
              </a>
            </div>
          </div>,
          portalTarget,
        )}
    </>
  );
}
