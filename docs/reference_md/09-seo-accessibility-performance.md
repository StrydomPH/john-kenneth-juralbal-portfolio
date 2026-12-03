# 09 · SEO, Accessibility and Performance

**Goal:** The site loads fast, works for everyone, and looks good when shared on LinkedIn or Messenger. Recruiters notice slow or broken portfolios, and frontend interviewers often ask about this.

---

## SEO and link previews

- [ ] Site-wide `metadata` in `layout.tsx`: title "John Kenneth Juralbal · Web Developer", and a one-sentence description.
- [ ] **Open Graph image** (`opengraph-image.png`, 1200 × 630): your name, title and a simple background. This is what shows when you paste your link on LinkedIn.
- [ ] A favicon (`icon.png` in `src/app`). Your initials "JK" on your accent color works.
- [ ] `sitemap.ts` and `robots.ts` in `src/app`, so search engines find every case study.
- [ ] Set `metadataBase` to your live URL once you have it, so preview images use full links.

## Accessibility

- [ ] Exactly one `<h1>` per page, and headings in order.
- [ ] Every image has meaningful `alt` text. Purely decorative images use `alt=""`.
- [ ] You can reach and use every link and button with the **Tab** key, and the focused item is clearly outlined.
- [ ] Text has enough contrast against the background **in both light and dark mode** (4.5:1 for normal text). Check `muted` text and the chip tags especially.
- [ ] The theme toggle works with the keyboard and its label says what it will do.
- [ ] Every button and link is at least 44 × 44 px on phones.
- [ ] Icon-only links have an `aria-label`.
- [ ] The page works zoomed to 200%.

## Performance

- [ ] All images use `next/image`.
- [ ] Fonts load through `next/font`.
- [ ] No large animation libraries. If you add motion, keep it to small CSS transitions.
- [ ] Only the small parts that need interaction are Client Components.

---

## Check it

Run **Lighthouse** in Chrome DevTools on the live site (file 10), in mobile mode, once in light mode and once in dark mode. Aim for **90 or higher** in Performance, Accessibility, Best Practices and SEO. Fix whatever it lists, starting with the biggest items.

---

## Done when

- [ ] All checkboxes above are ticked.
- [ ] Lighthouse scores 90+ on the home page and one case study page.
- [ ] Pasting your link in a LinkedIn message shows your preview image and title.

---

## Interview questions to be ready for

- "How did you make your site accessible?"
- "What did Lighthouse flag, and how did you fix it?" (Keep a note of what you fixed. This makes a strong, specific answer.)
