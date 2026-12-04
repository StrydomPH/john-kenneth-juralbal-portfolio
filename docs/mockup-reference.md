# Mockup reference

Exact values pulled from the **Portfolio Mockups** canvas
(`claude.ai/artifact/GZPpuB1HebjUxA4MR4ioqN`), read on 2026-12-03. The
`docs/reference_md/*` specs describe each section in words; this file has
the pixel-exact CSS the mockup actually draws, for anything the specs
left general (exact radii, paddings, font sizes per breakpoint). Where the
two disagree, prefer this file — it's the real design, not a description
of it.

The canvas has 12 artboards across two pages. "Portfolio": `Main` (phone,
light/dark) and `MainDesktop` (desktop, light/dark) are the same
component with `phone`/`dark` props; `CaseStudy` (phone, light/dark) is
the case study page. There's no separate desktop case study artboard —
the case study's one-column `max-w-[800px]` layout is the same at every
width (matches `05-case-study-pages.md`). "Admin (Phase 2)" (added
2026-12-04, see the "Admin" section below): `AdminLogin`,
`AdminProjects`/`AdminProjectsDesktop`, `AdminEditor`/
`AdminEditorDesktop`/`AdminEditorDesktopDark`.

## Colors

Confirmed to match `src/app/globals.css` exactly, token for token, light
and dark. No changes needed there. (The mockup's case study page also
defines one extra token not in `00-overview.md`'s table: a `callout`
background for the "hard problem" box — `#e8f1ff` light / `#12284a` dark.
Spec 05 needs a token or inline value for this.)

Spec 03 added two more tokens the mockup uses but `00-overview.md` doesn't
list, now in `globals.css` and `CLAUDE.md`:
- `ring` — the pale circle behind the hero photo. `#dbe8fb` light /
  `#1f3758` dark.
- `pill-text` — the status pill's text and dot. `#1e40af` light /
  `#93c5fd` dark. Darker than `chip-text` so it reads on the smaller pill.
  Spec 04 reuses it for the project card status line.

## Shape note: two radii, not one

`00-overview.md` says "buttons and inputs rounded-[10px]." The mockup
mostly agrees, but draws a few small, non-interactive or link-styled
elements at **8px** instead: the header's JK logo badge, and the header's
"Resume" link (an `<a>` styled like an outline button, not a `<button>`).
Real `<button>` elements (theme toggle, mobile menu button) are 10px in
the phone/desktop home mockup, matching the written spec. Already fixed
in `Header.tsx` to use 8px for the two non-button cases.

The case study mockup is slightly inconsistent with itself — its own
theme toggle button and its "Watch the demo video" button are drawn at
8px, not 10px. Spec 05 will follow the 10px written-spec rule for real
buttons there too, for consistency with the rest of the site, and treat
that as the mockup's own inconsistency rather than a rule to copy.

## Header (spec 02 — already built)

- Row: `max-w-1120px` container, `padding: 10px 20px`, `min-height: 64px`.
- Logo: 32×32 badge, `radius 8px`, accent bg; name in Space Grotesk 700,
  16px.
- Desktop nav: links `gap: 28px`, `font-size: 15px`, `muted` color, then
  Resume link (`padding: 10px 18px`, `border: 1.5px solid accent`,
  `radius: 8px`), then the theme toggle.
- Icon buttons (theme toggle, menu): 44×44, `border: 1px solid border`,
  `radius: 10px`, `bg: surface`.
- Mobile menu panel: `border-top: 1px solid border`, `padding: 4px 20px
  20px`; links `padding: 15px 0`, `border-bottom` divider except the last
  (Contact); "Download resume" button `margin-top: 8px`, `padding: 14px`,
  `radius: 10px`, accent bg, centered, weight 600.

## Hero (spec 03)

**Phone:** `padding: 28px 20px 24px`, `gap: 20px` down the whole section.
- Row: 96px photo circle (ring bg, 86px image inset, 2px border in `bg`
  color) + pill/location stack, `gap: 16px`. **Pill/location block is
  vertically centered against the photo** (`self-center`, per the
  user's own request, docs/build-notes.md "19") — the mockup's own
  markup doesn't specify this either way; top-aligned (the default)
  visibly sat higher than the photo's middle once the two were
  side-by-side at the photo's full 96px height.
- Pill: `padding: 5px 10px`, `radius: 999px` (fully round), `bg: pill`,
  `color: pillText`, 13px/weight 600, with a 7px dot.
- Location: 14px, `muted`.
- `<h1>`: Space Grotesk 700, **34px**, `line-height: 1.08`,
  `letter-spacing: -0.02em` — matches the mockup exactly again. (Briefly
  overridden to a smaller fixed size, then a fluid `clamp()`, chasing a
  "must be one line" requirement — docs/build-notes.md "17" and "18".
  The user decided 2 lines is fine after all, so "19" reverted this to
  the mockup's original value; the name became its own full-width row
  below the photo+pill row instead of pairing with the line in one
  block, which is the one structural difference from the original
  layout that's staying.) Desktop keeps the mockup's fixed 60px,
  untouched throughout all of this.
- Line under h1: 17px, `line-height: 1.55`, `muted`.
- Buttons: 2-column grid, `gap: 10px`, `padding: 14px 8px`, `radius:
  10px`. "View projects" = accent fill; "Resume" = 1.5px border outline.
- GitHub/LinkedIn row: `gap: 8px`, `padding: 11px 14px`, `radius: 10px`,
  `bg: surface`, 14px/weight 500.

**Desktop (`md:`):** one row, `gap: 64px`, text flex-1 / photo `flex:
none` 280px (252px image inset, 4px border), `padding: 88px 24px 64px`.
- Pill text: "Open to web development internships", 14px, `padding: 6px
  12px`, 8px dot.
- `<h1>`: **60px**, `line-height: 1.04`.
- Line: 21px, `max-width: 560px`.
- Buttons: single row, `flex-wrap`, `gap: 10px`, `padding: 14px 26px`
  (GitHub/LinkedIn `14px 18px`). "Resume" button reads "Download resume"
  on desktop (matches `03-hero.md`'s `hidden md:inline` label swap).

## Facts strip (spec 03)

- Wrapper: no own padding beyond the section's; **phone** `0 20px 8px`,
  **desktop** `0 24px 24px`.
- Card: `border: 1px solid border`, `radius: 14px` (not `2xl`/16px —
  see the shape note above), `bg: surface`, 3-column grid, dividers
  (`border-left: 1px solid border` on items 2 and 3 only).
- Cell padding: phone `14px 12px`, desktop `24px 28px`.
- Number: Space Grotesk 700, phone **24px**, desktop **34px**,
  `accentStrong` color.
- Label: phone 12.5px, desktop 15px, `muted`, `margin-top: 6px`.

## Section heading layout (About, Skills — spec 06/07)

Both: `max-width: 1120px`, section `padding` phone `44px 20px`, desktop
`88px 24px`. Flex-wrap row, `gap: 20px 56px`: heading in a narrow column
(`flex: 1 1 240px`), content in a wide one (`flex: 999 1 520px`) — the
`999` grow factor is what makes it wrap to "heading above, content below"
on phones (240px min can't fit beside 520px min) while sitting side by
side once there's room for both, with no media query needed. `<h2>`:
Space Grotesk, phone 26px / desktop 36px, `letter-spacing: -0.01em`.

## About (spec 06 — built)

- Body text: 17px, `line-height: 1.7`, `muted`, `max-width: 640px`. Built
  as `max-w-prose` (Tailwind's 65ch) — a direct match for
  `06-about.md`'s "about 65 characters per line."
- Education/Certification cards: `auto-fit, minmax(240px, 1fr)` grid,
  `gap: 12px`; each card `padding: 18px`, `border: 1px solid border`,
  `radius: 14px`, `bg: surface`. Label: 12px/weight 600/uppercase/`muted`/
  `letter-spacing: 0.06em`. Title: bold. Details: `muted`, 15px. Built as
  a fixed single column on phones, `md:grid-cols-2` grid instead of
  auto-fit — same reasoning as the projects grid and case study details
  box (`06-about.md` states the column count directly).
- Card text itself: the mockup abbreviates ("BS Computer Engineering",
  "...Antipolo"); `06-about.md` spells out the full title and campus
  name and its "Done when" requires matching the content doc exactly, so
  the written spec's wording wins here, not the mockup's shortened copy.
- Heading/content split layout: built as the reusable `SplitSection`
  component (shared with Skills, spec 07) using the mockup's flex-wrap
  values from "Section heading layout" above.

## Skills (spec 07 — built)

- Groups stack with `gap: 20px` down the content column (the shared
  `SplitSection` content div already has this gap — no extra value
  needed). Group label: 13px/weight 600/uppercase/`muted`/
  `letter-spacing: 0.05em`, `gap: 8px` to its tags.
- Tags: `flex-wrap`, `gap: 6px`, `padding: 7px 12px`, 15px. "Using" tags
  (`known` in the mockup): `border: 1px solid border`, transparent
  background, `text` color. "Currently Learning" tags (`learning`):
  `border: 1px dashed accent`, `bg: chip` (the mockup's `pill` token,
  same value), `color: pillText`.
- Built as the reusable `SplitSection` component (no new layout code).
  Style for each tag comes from the group's `variant` field in
  `skills.ts`, matching `07-skills.md`'s "style comes from the group's
  data, not a special case in the markup."
- Two deviations from the mockup, both because the written spec is more
  specific: tags are `rounded-md` (6px) here instead of the mockup's
  8px — `00-overview.md`/`CLAUDE.md` state "rounded-md for tags"
  directly; and "Deployment and Tools" keeps the full "Linux (Ubuntu)
  server setup" text instead of the mockup's shortened "Linux (Ubuntu)"
  — `07-skills.md`'s table is the one that must match the resume.

## Projects section (spec 04)

- Section: `bg: surface`, `border-top`/`border-bottom: 1px solid border`.
- Cards grid: mockup uses `auto-fit, minmax(280px, 1fr)`, `gap: 16px 24px`.
  Built as a fixed `md:grid-cols-2` instead — `04-projects-section.md`
  states the layout directly ("one column on phones, two side by side
  from md: up"), which is more specific than the mockup's loose
  auto-fit, so the written spec wins here (CLAUDE.md: mockup wins only
  where the spec is loose).
- Card: `bg` background, `border: 1px solid border`, `radius: 16px`
  (project cards are the one card type actually at the written spec's
  16px — stat/about cards are 14px, see the shape note).
- Cover: `aspect-ratio: 16/9`.
- Card body: `padding: 20px`, `gap: 10px`, `flex: 1` so buttons sit at
  the bottom via `margin-top: auto` on the button row.
- Status line: 13px/weight 600, `pillText` color. Checked against
  `04-projects-section.md`'s "small, bold blue": `pillText` *is* a blue
  (`#1e40af` light / `#93c5fd` dark, darker/lighter than `accent` for
  contrast on small text) — the spec's wording doesn't require the
  `accent` token specifically. Built as `pillText`, matching the mockup.
- Title: Space Grotesk 21px.
- Summary: `muted`, 15px, `line-height: 1.6`.
- Stack tags: `padding: 4px 10px`, `radius: 6px` (= `rounded-md`), `bg:
  chip`, `color: chipText`, 13px/weight 500.
- Button row: `margin-top: auto; padding-top: 8px`, grid `gap: 8px`.
  One button (`1fr`) when no live site; two equal columns when there is
  one — matches the `linkCols` prop (`'1fr'` vs `'repeat(2, 1fr)'`) in the
  mockup's data.

## Contact (spec 08 — built)

- Section: `bg: band`, white text, `bandMuted` for the body line. Three
  new tokens added for this spec: `band-ink`, `band-muted`,
  `band-border` — fixed values, no `.dark` override, since the mockup's
  own `bandInk`/`bandMuted`/`bandBorder` are identical in its light and
  dark theme objects (the whole band stays the one dark blue regardless
  of site theme).
- Body: 17px, `max-width: 560px`.
- Buttons grid: phone 3 columns, desktop 4; "Email me" spans the full
  width on phones (`grid-column: 1 / -1`) and sits as a normal cell on
  desktop. Email button: white bg, `bandInk` text, weight 600, `padding:
  15px 16px`. The other three: `1.5px solid bandBorder`, white text,
  weight 600, 15px, `padding: 13px 6px`. Built with `min-h-11` added on
  top of the mockup's padding, so the written spec's "every button at
  least 44px" holds regardless of padding/font rounding.

## Footer (spec 02 — border/text-color mismatch fixed in spec 08)

- `bg: band`, `border-top: 1px solid bandBorder`, `padding: 18px 20px`.
- `bandMuted` copyright text, 13px; "Back to top" link is solid white,
  weight 600. The border-top and `bandMuted` copyright color were
  missing from the original `Footer.tsx` (copyright was plain white) —
  this page's earlier note calling it "already matching" was wrong.
  Fixed while adding the `band-*` tokens for spec 08's Contact section,
  since Footer needed the same two tokens. Padding is still the
  Container's `px-5 md:px-6` + `py-6` (20/24px, 24px), not the mockup's
  exact `18px 20px` — a pre-existing spec-02 choice, left as is since
  fixing it isn't part of spec 08's own scope.

## Case study page (spec 05)

- Header: the mockup draws logo + toggle only, but `05-case-study-pages.md`
  says directly "Same header as the home page" — more specific, so spec
  wins (CLAUDE.md). Built with the full shared header (nav + mobile menu).
- Article: `max-width: 800px`, `padding: 32px 20px 64px`, `gap: 32px`
  between every block (top block, details box, demo button, cover image,
  each section, screenshots, next-project card, back link).
- "← Back to projects" link: `padding: 10px 0`, 15px/weight 500, `muted`.
- `<h1>`: Space Grotesk, 32px, `line-height: 1.12`.
- Summary line under h1: 17px, `muted`.
- **Details box** (`<dl>`): `auto-fit, minmax(140px, 1fr)` grid, `gap:
  18px`, `padding: 20px`, `border: 1px solid border`, `radius: 12px`,
  `bg: surface`. Label (`<dt>`): 12px/weight 600/uppercase/`muted`.
  Value (`<dd>`): normal weight, `line-height: 1.5`.
- "Watch the demo video" button: full width, `padding: 14px 24px`,
  accent bg (written-spec 10px radius; see the shape note for why the
  mockup itself draws this at 8px).
- Cover image: mockup draws `aspect-ratio: 16/9`, `radius: 14px`. Built
  at natural aspect ratio instead (deviation, see below); the 14px
  radius and `chip` background (while loading, and for the no-image
  placeholder) stay as drawn.
- Section headings (`<h2>`): Space Grotesk, 24px.
- Body paragraphs: 17px, `line-height: 1.7`, `muted`. List items (`What
  it does`) bold the lead phrase in `text` color, rest in `muted`.
- **"A hard problem I solved" callout**: `padding: 22px`, `radius: 14px`,
  `bg: callout` (the extra token noted above), `border: 1px solid
  border`.
- Screenshots: `auto-fit, minmax(280px, 1fr)` grid, `gap: 18px`; mockup
  draws each at `aspect-ratio: 4/3`, `radius: 12px`. Built at natural
  aspect ratio instead (deviation, see below), radius unchanged; caption
  14px `muted` below.
- **Next project card**: full block link, `padding: 20px`, `radius:
  14px`, `border: 1px solid border`, `bg: surface`. "Next project" label
  13px/weight 600/uppercase/`muted`; title Space Grotesk 20px/weight 600
  with a trailing "→".
- "← Back to all projects": `padding: 10px 0`, weight 600, `accent`
  color (no underline in the mockup, unlike the "Back to projects" link
  above it, which is `muted`).
- Footer here adds "TypeScript and Tailwind CSS" to the Built-with line,
  unlike the home page's footer. Resolved: `docs/portfolio-content.md`'s
  Footer line says "Built with Next.js" with no qualifier, so that's the
  user's intended copy — the shared `Footer.tsx` is unchanged and the
  mockup's longer line is treated as its own inconsistency.
- `callout` token (the "hard problem" box background, noted above) is
  now in `globals.css` and `CLAUDE.md`'s token list.
- Details box: built as `grid-cols-2 md:grid-cols-4` instead of the
  mockup's `auto-fit, minmax(140px, 1fr)` — same reasoning as the
  projects grid (05-case-study-pages.md states the column counts
  directly).
- **Cover image and screenshots, natural aspect ratio (2026-12-04
  fix):** the mockup's `AdminEditor` artboards use placeholder boxes
  for these, drawn at fixed 16:9/4:3 ratios — there's no real
  screenshot in the canvas to check against. Once a real one went live
  (a ~2.1:1 app UI screenshot), the fixed-ratio `object-cover` crop cut
  off both edges and, because the `sizes` hint requests a box narrower
  than the cropped width, forced the browser to upscale a smaller file
  into that box — visibly blurry. Built instead with the image at its
  own natural shape (`width`/`height` only as a placeholder ratio to
  reserve space before load, `h-auto w-full` to size to the real
  image), full and sharp, radius unchanged. The home page's project
  cards (`ProjectCard.tsx`) keep the 16:9 crop, since those sit in a
  grid where rows need to line up.
- **Click-to-enlarge screenshot viewer (2026-12-04, new — not in the
  mockup at all):** the cover image and every gallery screenshot are
  now a `<button>` that opens a larger view. No artboard draws this;
  it's built from two patterns the mockup/admin already established —
  the admin delete dialog's native `<dialog>` card
  (`DeleteProjectButton.tsx`: `border-border bg-bg rounded-2xl border`)
  and the header's 44×44 `border-border bg-surface rounded-[10px]`
  icon buttons (`Header.tsx`'s theme toggle). The dialog card sizes up
  to `min(1200px, 100vw − 32px)`; the image inside is `object-contain`
  (never cropped), capped at `100dvh − 170px` tall so the counter/close
  row and caption always fit without scrolling. Previous/Next (44×44,
  same icon-button style) and the ← / → keys step through the combined
  set (cover first, then the gallery), wrapping at both ends; hidden
  when there's only one image. Close via the × button, Esc, or a
  backdrop click — all native `<dialog>` behavior, same as the delete
  confirm. Implementation: `src/components/ScreenshotViewer.tsx`.

## Admin (spec 11 — restyled from the canvas's "Admin (Phase 2)" page)

Six artboards, read 2026-12-04: `AdminLogin` (phone), `AdminProjects` /
`AdminProjectsDesktop` (the list, phone and desktop), `AdminEditor` /
`AdminEditorDesktop` / `AdminEditorDesktopDark` (the editor). Each is one
component with `dark`/`phone` props, same pattern as `Main`/`MainDesktop`.
Colors match `globals.css`'s existing admin tokens except two the mockup
draws slightly differently (now fixed — see "Token changes" below), plus
four new tokens the mockup needs that spec 11 never did: `shot` (image
placeholder boxes), `draft` (the Draft status pill's background — its
text is `muted`), `switch-off` (the Published switch's "off" track) and
`scrim` (the delete dialog's backdrop).

- **Shell** (`AdminHeader.tsx`, shared by the list and the editor): `bg`
  background, `border-bottom: 1px solid border`, `min-height: 60px`,
  `padding: 10px 20px`, content capped at **1120px** on the list and
  **1200px** on the editor (two different widths, not a shared
  constant — matches the two artboards exactly). JK badge 32px, 8px
  radius (shape note above), accent bg. "Admin" in Space Grotesk 700,
  16px. "View site ↗" / "View page ↗" link: `muted`, 14px — the list
  links to `/`, the editor links to the project's own case study page.
  Theme toggle (not in the mockup; added per the user's choice) sits
  between that link and "Sign out" (outline button, 10px radius).
- **Sign in** (`AdminLogin.dc.html`): centered on `surface`. Card:
  `max-width: 400px`, `padding: 28px 22px`, 16px radius, `bg`
  background. JK badge 40px. h1 26px, `letter-spacing: -0.01em`.
  Inputs 48px tall, 16px text. Full-width accent button, 44px min.
  Muted note box below the form ("Sign-ups are turned off…"), `surface`
  background, 13px. "← Back to portfolio" link under the card, `muted`,
  15px. The theme toggle sits top-right of the page, not in the card.
- **Projects list** (`AdminProjects.dc.html` / `…Desktop.dc.html`): h1
  28px phone / 34px desktop. Count line ("N published · M draft"),
  `muted`, 15px. "+ New project": full width on phone, accent bg.
  - *Phone*: one card per project, 14px radius, `bg` background,
    `padding: 14px`. Row: 64×48 thumbnail (`shot` placeholder or the
    cover image), title (15px/600), `/projects/slug · #n` (`muted`,
    13px), status pill. Then a 2-column grid: Edit (accent outline,
    1.5px) and Publish/Unpublish (bordered). Then a row: 44px up/down
    icon buttons (SVG chevrons, 40% opacity when disabled) and a
    Delete text button pushed to the right with `margin-left: auto`.
  - *Desktop*: one table, `border: 1px solid border`, 14px radius.
    Header row: `grid-template-columns: 3fr 2fr 120px 110px 300px`
    (Project / Address / Status / Order / Actions), 12px/600/uppercase/
    `muted`. Each row repeats those columns: 64×44 thumbnail + title,
    `/projects/slug` (`muted`), status pill, 40px up/down buttons,
    then Edit/Publish/Delete right-aligned.
  - **Status pill**: `Published` → `chip`/`chip-text` (reused, same
    values as the public site's tag chips). `Draft` → `draft`
    background, `muted` text. `border-radius: 999px`, `padding: 4px
    10px`, 12px/600.
  - **Delete confirm**: a dialog, not inline — `max-width: 420px`,
    16px radius, `bg` background, over a `scrim` backdrop. Title 22px,
    body `muted`, then a 2-column grid: bordered Cancel and a solid
    `danger`/`on-danger` Delete button. Built with the native
    `<dialog>` element (`showModal()`/`close()`), not a hand-rolled
    overlay — free focus trap and Esc-to-close. Portaled to
    `document.body` since the editor's copy of this dialog would
    otherwise sit inside that page's own big `<form>`, and a `<form>`
    can't nest inside another one.
  - Footnote below the list, `muted`, 14px: "Only published projects
    appear on the site…"
- **Editor** (`AdminEditor.dc.html` / `…Desktop(Dark).dc.html`): "←
  All projects" link above the h1. h1 26px phone / 32px desktop, plus
  the same status pill as the list, reflecting the project's state as
  of page load (a toggle inside the Visibility card only takes effect
  on Save, same as the mockup). Two columns above `lg:` (`flex: 999 1
  620px` main / `flex: 1 1 320px` sidebar); stacked below it. Every
  card: `bg` background, `border: 1px solid border`, 14px radius,
  `padding: 18px`, h2 17px/600.
  - **Basics**: Title, Page address (a `/projects/` prefix chip inside
    the same 46px-tall bordered box as the input, not a separate
    label), Card summary (textarea + a `muted` 13px hint line), then a
    2-column grid for Role/Status/Status note/Started.
  - **Tech stack**: chips (`chip`/`chip-text`, 8px radius, a ×
    remove button sized to a 32px tap target inside the chip) plus an
    Add input/button row, then the Stack details field.
  - **Links**: Demo video / Live site / GitHub repository, each a plain
    labeled URL input with a placeholder instead of a default value.
  - **Case study**: a "Markdown" label top-right. Below `md:`, a
    2-segment Write/Preview tab control (`surface` track, `bg` behind
    the active tab) swaps between the `<textarea>` and the
    `CaseStudyBody` preview; at `md:` and up both show side by side
    and the tabs are hidden.
  - **Visibility** (sidebar): the Published control is a 48×28 pixel
    switch (`role="switch"`), not a checkbox — accent when on,
    `switch-off` when off, a white 22px thumb that slides between
    `justify-start`/`justify-end`. "Show on the home page" (`featured`)
    stays a real checkbox underneath. Order is a narrow (72px) number
    input. Save/Cancel live in this card at `lg:` and up; below that
    they move to a sticky bottom bar (`bg` background, `border-top`,
    two-column grid) so they're reachable without scrolling back up.
  - **Cover image**: a 16:9 `shot`-colored box (the image itself, once
    set) plus a "Replace image"/"Add cover image" button. The mockup
    also shows an alt-text field here; skipped, since `Project` has no
    cover-alt column — only the case study's screenshot `alt` fields
    exist.
  - **Screenshots**: the mockup shows a thumbnail, a one-line caption
    and an edit-pencil icon per row; built instead with a
    thumbnail, an inline Replace/Upload control, and separate Alt
    text/Caption inputs, since the real data needs both fields
    editable, not just viewable.
  - **Delete project**: `danger-border` instead of `border`, same
    Delete confirm dialog as the list (outline-styled here, since it's
    the card's only control rather than a quiet row action).
  - A "Saved" status toast appears after a successful save — built as
    a query param (`/admin?saved=1`, set by `createProject`/
    `updateProject`'s redirect) read on the list page, matching the
    mockup's post-save message but shown after landing back on the
    list rather than as in-place state on the editor (both actions
    already redirected to `/admin` before this restyle).

### Token changes

- `danger` (dark): `#fca5a5` → `#f87171`, matching the mockup exactly.
- `danger-border`: `#fecaca` → `#f3c7c7` (light), `#7f1d1d` → `#5b2430`
  (dark).
- New: `shot` (`#e3edfa` / `#14294a`), `draft` (`#eef1f5` / `#1a2840`),
  `switch-off` (`#b8c6da` / `#33496b`), `on-danger` (`#ffffff` /
  `#1a0505`), `scrim` (`rgb(5 12 28 / 0.55)`, same value both themes —
  it sits over whichever background is showing, not on one).

### Deliberate deviations from the mockup

- **Status** stays a free-text input, not the mockup's 3-option
  select — real rows hold values like "In development" plus a
  separate `statusNote`, which the mockup's version doesn't have room
  for.
- The mockup's sample email (`kennethjuralbal@gmail.com`) and password
  text on the sign-in artboard are mockup placeholders, not copied into
  the real form.
