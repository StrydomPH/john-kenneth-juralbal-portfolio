# 08 · Contact Section

**Goal:** Make it easy for a recruiter to reach you, without exposing more personal data than needed.

---

## Content

- **Heading:** Let's talk.
- **Line:** I'm looking for a web development internship. The fastest way to reach me is by email or LinkedIn.
- **Email:** kennethjuralbal@gmail.com, as a `mailto:` link
- **LinkedIn:** linkedin.com/in/john-kenneth-juralbal-3a318b278
- **GitHub:** github.com/StrydomPH
- **Resume:** a "Download resume" link to `/resume.pdf`

---

## Requirements

- `<h2>` reads "Let's talk." with `id="contact"`.
- The section uses the dark `band` color in both themes, with white text, so it closes the page clearly. The footer below uses the same color.
- **Buttons:**
  - **Phone:** "Email me" as a full-width white button, then LinkedIn, GitHub and Resume in one row of three outline buttons.
  - **From `md:` up:** all four in one row.
- Every button is at least 44 px tall.
- **Don't publish your mobile number** on the site. It's on your resume, which you send directly to employers. A public page can be read by anyone, including spammers.
- Put the no-photo resume PDF in `public/resume.pdf`, and update it whenever your resume changes.

---

## Optional, later: a contact form

Skip this for Phase 1. If you add one later:
- It needs a server action or an email service (for example Resend) to actually send messages.
- Add spam protection (a hidden "honeypot" field, or Cloudflare Turnstile).
- A `mailto:` link works fine until then, and nothing can break.

---

## Done when

- [ ] The email link opens a new email.
- [ ] LinkedIn and GitHub links open in new tabs.
- [ ] The resume downloads and is the latest no-photo version.
- [ ] No phone number appears anywhere on the site.
