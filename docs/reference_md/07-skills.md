# 07 · Skills Section

**Goal:** A quick list of your tools, grouped like your resume, so a recruiter can match you to a job post.

---

## Content (matches your resume)

| Group | Skills |
|---|---|
| Languages | JavaScript, SQL (PostgreSQL), HTML, CSS |
| Web Development | React (Vite), Node.js, Express, REST APIs |
| Deployment and Tools | Git and GitHub, Linux (Ubuntu) server setup, Nginx, PM2, Let's Encrypt SSL |
| AI-Assisted Development | Claude Code |
| Currently Learning | TypeScript, Next.js, Tailwind CSS, Docker |

Leave out the Hardware group here. Your portfolio is for web development roles.

---

## Requirements

- `<h2>` "Skills" with `id="skills"`.
- Store the groups as an array of objects in `src/data/skills.ts` and render them with `.map()`. Don't hand-write each tag.
- Same layout as About: heading left on desktop, above on phones.
- Group names as small uppercase `muted` labels.
- Skills you use: outlined tags (`border` color, transparent background).
- **Currently Learning:** tags tinted pale blue with a **dashed** accent border, so they're clearly separate from skills you already use. The style comes from the group's data, not a special case in the markup.
- Once the site is live, **move TypeScript, Next.js and Tailwind CSS out of "Currently Learning"** into the main groups. You'll have used them for a real project. Update your resume and LinkedIn at the same time.

---

## Done when

- [ ] All groups show, matching the resume.
- [ ] Tags wrap neatly on a phone.
- [ ] Skills come from a data file, not repeated markup.

---

## Avoid

- Skill bars, percentages or star ratings. They say nothing concrete, and "80% React" invites a hard question.
- Logos for every tool. Plain text tags are cleaner and faster.
