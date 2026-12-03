# 03 · Hero Section and Facts Strip

**Goal:** The first screen a recruiter sees. In about five seconds it should tell them who you are, what you do, and how to see your work. Match the mockup's phone hero first, then the desktop hero.

---

## Content

- **Status pill:** "Open to internships" on phones, "Open to web development internships" from `md:` up, with a small dot in front.
- **Location:** Antipolo City, Philippines
- **Name (`<h1>`):** John Kenneth L. Juralbal
- **Line:** Computer Engineering student building web apps with React, Node.js and PostgreSQL.
- **Buttons:** View projects (filled accent, scrolls to `#projects`) and Resume (outline, opens `/resume.pdf`). From `md:` up, the second button reads "Download resume".
- **Links:** GitHub ↗ and LinkedIn ↗, styled as small `surface`-colored buttons.
- **Photo:** your 2x2 ID photo.

---

## Layout

**Phone (default):**
1. A row with the **photo** (96 px circle) on the left, and the **pill** and **location** stacked on the right.
2. The name at about 34 px, then the line.
3. The two main buttons **side by side**, each half the width.
4. GitHub and LinkedIn below.

**From `md:` up:**
- Text on the left; the photo on the right as a 280 px circle.
- Name at about 60 px. All four buttons in one row.

**The ID photo:**
- Crop it as a circle (`rounded-full`, `object-cover`) and set `object-position` slightly above center (about 50% 30%) so your face sits in the middle.
- Put it inside a slightly larger circle in a pale blue (`ring` color) with a thin border in the page background color. This frames it so the white background of the ID photo looks deliberate, especially in dark mode.
- Use `next/image` with `priority`, since it's at the top of the page, and `alt="Portrait of John Kenneth Juralbal"`.

---

## Facts strip (directly under the hero)

One rounded card in the `surface` color with **three equal columns**, divided by thin lines:

| Number | Label |
|---|---|
| 10 | campuses will use my payroll system |
| ~1,000 | faculty and staff on that payroll |
| 1 | live business on a system I maintain |

- Numbers in Space Grotesk, `accent-strong` color: about 24 px on phones, 34 px on desktop.
- Labels in small `muted` text. They wrap to three or four lines on phones, which is fine.
- Keep it three columns on every screen size. Don't let the third item drop to its own row.
- Store the three facts in an array and render them with `.map()`.
- **Only real numbers.** If any of these changes (for example, once the payroll system is live), update it here and on your resume.

---

## Learn first

- `next/image`: `width`, `height`, `alt`, `priority`.
- Responsive classes for changing layout: `flex-col` vs `md:flex-row`, and `hidden md:inline` to swap short and long labels.
- Why heading order (`h1` → `h2` → `h3`) matters.

---

## Done when

- [ ] On a 390 px phone, the photo, name, line and both main buttons are visible without scrolling.
- [ ] On a laptop, the layout switches to text left and photo right.
- [ ] The photo is sharp, round and centered on your face in both themes.
- [ ] The facts strip stays three columns from 360 px up.
- [ ] Every button and link is at least 44 px tall on phones.

---

## Avoid

- Typing animations, rotating titles or particle backgrounds.
- Claims you can't back up ("expert", "passionate full-stack ninja").
