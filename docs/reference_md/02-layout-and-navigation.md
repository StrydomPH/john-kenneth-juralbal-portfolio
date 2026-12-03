# 02 · Theme, Layout, Navigation and Footer

**Goal:** The frame every page sits in: your color tokens for light and dark mode, the fonts, a header that works on phones first, and the footer. Match the **Portfolio Mockups** canvas.

---

## Part A: Theme tokens and dark mode

1. **Fonts.** Load Space Grotesk (headings) and Inter (body) with `next/font/google` in `layout.tsx`, and expose them as CSS variables so Tailwind can use them.
2. **Color tokens.** In `globals.css`, define every token from the table in `00-overview.md` as a CSS variable, once for light mode and again inside a `.dark` selector for dark mode. Register them with Tailwind's `@theme` so you can write classes like `bg-bg`, `bg-surface`, `text-muted`, `border-border` and `bg-accent`.
3. **Class-based dark mode.** Tailwind follows the device's setting by default. You want a toggle too, so switch Tailwind to the `.dark` class. Look up "dark mode, toggling manually" in the Tailwind docs; in Tailwind v4 it's one `@custom-variant` line in `globals.css`.
4. **The toggle.** Use the **next-themes** package. It adds or removes the `dark` class on `<html>`, remembers the visitor's choice, starts from their device setting, and prevents the white "flash" before dark mode loads. Wrap your app in its provider and add `suppressHydrationWarning` to `<html>`, as its README explains.

Because components use tokens (`bg-surface`) instead of fixed colors, most of them need **no** `dark:` classes at all. The tokens switch on their own.

---

## Part B: Header (phone first)

**On phones (the default styles):**
- Left: a 32 px rounded square in the accent color with "JK", then your name. Both link to the top.
- Right: two 44 × 44 px buttons, **theme toggle** (moon in light mode, sun in dark mode) and **menu** (three lines, turning into an X when open).
- The menu opens **below the header**, pushing content down: About, Projects, Skills and Contact as large rows with dividers, then a full-width "Download resume" button.
- Tapping a link closes the menu.

**From `md:` up:**
- Hide the menu button. Show the links in a row, then a "Resume" outline button, then the theme toggle.

**Requirements**
- The menu and theme buttons are Client Components (they have state). Keep them small: the header itself stays a Server Component that renders them.
- Both icon buttons have an `aria-label` that says what they'll do ("Open menu" / "Close menu", "Switch to dark mode"). The menu button also has `aria-expanded`.
- Use inline SVG icons with `aria-hidden="true"`, not emoji.

---

## Part C: Page structure and footer

- `layout.tsx`: `<html lang="en">`, the fonts, the theme provider, `<Header />`, `<main>` and `<Footer />`.
- Content width: `max-w-[1120px] mx-auto`, with `px-5` (20 px) side padding on phones and `md:px-6`.
- Section spacing: `py-11` (44 px) on phones and `md:py-[88px]` on desktop.
- Each section in `page.tsx` has an `id` (`about`, `projects`, `skills`, `contact`), plus `scroll-mt` so a sticky header doesn't cover its title.
- **Footer:** the `band` color, with "© 2026 John Kenneth L. Juralbal · Built with Next.js" on the left (show the current year automatically) and a "Back to top ↑" link on the right. On phones, the two wrap onto separate lines.

---

## Learn first

- `next/font` and CSS variables.
- Tailwind v4 `@theme` and custom colors.
- Tailwind dark mode with a class, and the **next-themes** README.
- Mobile-first breakpoints: unprefixed classes apply to every screen; `md:` applies from 768 px up.
- `useState` for the menu, and why only small parts need `"use client"`.

---

## Done when

- [ ] Fonts and colors match the mockup on a phone and a laptop.
- [ ] The theme toggle switches modes, remembers your choice after a reload, and doesn't flash white on load in dark mode.
- [ ] A visitor whose phone is set to dark mode sees dark mode first.
- [ ] The phone menu opens, shows an X, closes when you tap a link, and works with the keyboard.
- [ ] From 768 px up, the links show in the header and the menu button disappears.
- [ ] Nothing scrolls sideways at 360 px wide (the smallest common phone width).
- [ ] No hex colors typed into any component; all come from tokens.

---

## Interview questions to be ready for

- "How does your dark mode work, and how do you avoid the flash of the wrong theme?"
- "What does mobile-first mean in your CSS?"
- "Why is only the menu and the theme button a Client Component?"
