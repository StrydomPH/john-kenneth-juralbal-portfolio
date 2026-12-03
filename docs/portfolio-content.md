# Portfolio Content

Nov 26, 2026 · @John Kenneth

Everything the portfolio site will say, written and checked before any code. Correct anything I got wrong directly in this doc.

## Decisions so far

- **Design:** the [Portfolio Mockups](https://claude.ai/artifact/GZPpuB1HebjUxA4MR4ioqN) canvas is the reference: phone first, white and shades of blue, light and dark mode, Space Grotesk headings and Inter body text.
- **Build steps:** the portfolio spec files, 00–11.
- **Hosting:** Vercel's free Hobby plan instead of Cloudflare Pages, because the Phase 2 admin page needs a server.
- **Photo:** your 2x2 ID photo, cropped as a circle.
- **Wooden Bizarre:** the owner agreed to naming the business, linking the site and showing screenshots.
- **Scale:** about 1,000 faculty and staff across 10 campuses on the payroll system.

## Checklist

Finish this list before writing any code. Aim for about one week at your 2 hours a day.

- [x] Answer the questions at the end of this doc, then correct both case studies.
- [ ] Load the payroll system with dummy data: fake employees, schedules and salaries. No real names or pay.
- [ ] Take 4–6 payroll screenshots: login, an admin or HR dashboard, the payroll computation result, the PDF import, an employee's payroll history.
- [ ] Record a 2–3 minute payroll demo video with dummy data, upload it to YouTube as Unlisted, and save the link.
- [x] Ask the Wooden Bizarre owner whether you may name the business, link the site and show screenshots. Save their answer in writing (a chat message is enough).
- [ ] If the owner agrees, take 3–4 Wooden Bizarre screenshots with no customer data visible.
- [ ] Have ready: the no-photo resume PDF, your 2x2 photo, and your LinkedIn and GitHub links.

## Short bio

**Hero line (under your name):** Computer Engineering student building web apps with React, Node.js and PostgreSQL.

**About section:** I'm a Computer Engineering student at the University of Rizal System – Antipolo Campus, graduating in June 2027. I build and maintain web systems that real people use: a payroll system for all 10 campuses of my university, and a management system for a local business. I'm looking for a web development internship where I can learn from an experienced team. Right now I'm learning TypeScript, Next.js, Tailwind CSS and Docker — this site is built with the first three.

## Site copy

All the short text on the site, matching the mockups. The bio is above; the case studies are below.

**Header:** a "JK" mark, then John Kenneth Juralbal · About, Projects, Skills, Contact · Resume

**Hero**

- Status pill: "Open to internships" on phones, "Open to web development internships" on desktop
- Location: Antipolo City, Philippines
- Buttons: View projects · Resume ("Download resume" on desktop) · GitHub ↗ · LinkedIn ↗

**Facts strip**

| Number | Label |
| --- | --- |
| 10 | campuses will use my payroll system |
| \~1,000 | faculty and staff on that payroll |
| 1 | live business on a system I maintain |

**Project cards**

| Project | Status line | Card summary |
| --- | --- | --- |
| University of Rizal System Payroll System | In development · Private repository | Computes pay for about 1,000 faculty and staff across 10 campuses from their schedules and attendance, with role-based access for admin, HR, accounting and employees. |
| Wooden Bizarre Management System | Live · Sole maintainer | Runs a woodworking business's projects, job orders, inventory, QR attendance and client order tracking. I deployed it to an Ubuntu server and maintain it alone. |

**Contact**

- Heading: Let's talk.
- Line: I'm looking for a web development internship. The fastest way to reach me is by email or LinkedIn.
- Buttons: Email me · LinkedIn · GitHub · Resume

**Case study pages:** ← Back to projects · Watch the demo video · Next project · ← Back to all projects

**Footer:** © 2026 John Kenneth L. Juralbal · Built with Next.js · Back to top ↑

## Case study: University of Rizal System Payroll System

**One-line summary:** A payroll system that all 10 campuses of the University of Rizal System will use to compute pay for about 1,000 faculty and staff from their schedules and attendance.

**Role:** Backend developer on a team from March 2026, building almost all of the features while teammates handled the frontend and UI/UX design; now the sole developer. **Stack:** React (Vite), Node.js, Express, PostgreSQL **Status:** In development · Private repository · \[Demo video link\]

### The problem

The university's accounting office computes payroll by hand using Excel templates. The reports take a long time to finish, which delays pay, especially for part-time employees. This system is built to compute pay directly from imported schedules and attendance, replacing that manual work.

### What it does

- **Four account types with role-based access:** admin, HR, accounting and employee, each with its own screens and permissions.
- **Schedule and attendance import:** reads faculty schedules and attendance records from PDF files with a custom parser, so HR doesn't retype them.
- **Payroll computation:** matches each employee's teaching schedule against their attendance logs to compute gross pay, withholding tax and late deductions.
- **Archiving and reports:** archives payroll records monthly, re-archives a month when its attendance is edited, and saves finalized payroll reports as snapshots that can't change later.
- **Payroll history:** HR and employees can each view past payroll records.

### A hard problem I solved

Only time inside an employee's scheduled hours should count as hours worked. Late arrivals, undertime, and time logged outside the schedule must not be paid. I handled this by matching each attendance log against the employee's schedule for that day and counting only the time where the two overlap. One edge case was the day of the week: attendance is stored as timestamps with time zones (PostgreSQL's TIMESTAMPTZ), so each log's day had to be worked out in the right time zone before it could be matched against that day's schedule.

### What I learned

I started this project as a beginner in React, Node.js and PostgreSQL. It taught me to design records that must stay correct over time, like archived and finalized payroll, and to turn messy real-world input such as PDF schedules into data a program can use.

### Screenshots

&#91;4–6 screenshots with dummy data, each with a one-line caption.\]

## Case study: Wooden Bizarre Management System

**One-line summary:** A management system now used by a real business, which I deployed to a live server and now maintain on my own.

**Role:** My teammates built the first version starting April 2026 while I handled deployment; I now maintain and develop it alone. **Stack:** React, Node.js, Express, PostgreSQL · Ubuntu 22.04, Nginx, PM2, Let's Encrypt **Status:** Live at woodenbizarre.tech · Private repository

### What the system does

Wooden Bizarre is a woodworking business. The system manages its projects, distributes job orders to workers, tracks inventory, summarizes profit, records worker attendance through QR codes, and lets clients track their orders.

### What I did

- **Deployed it to production** on an Ubuntu 22.04 VPS: SSH access, UFW firewall, Nginx as a reverse proxy, PM2 to keep the Node.js server running, PostgreSQL, Let's Encrypt SSL and the domain's DNS.
- **Fixed deployment problems,** including file permission errors, a failing Certbot DNS challenge, and a frontend calling the wrong API path.
- **Keep it running:** redeploy new versions, resolve Git conflicts on the server, and change the live database schema without losing the business's data.
- **Added features after taking over:** QR-code attendance for workers and client order tracking, plus a refined UI.

### A hard problem I solved

After deploying, the frontend called the API with the wrong path prefix, so its requests didn't match the routes Nginx forwards to the Node.js server. I fixed the prefix in the frontend's API settings so every request reached the backend. Fixing it meant following the whole path a request takes: from the browser, through Nginx, to the Node.js server that PM2 keeps running.

### What I learned

Running a system that a real business depends on taught me how a web app actually reaches its users, and to be careful in production. I learned to redeploy safely, resolve Git conflicts on the server, configure CORS correctly, and change the live database schema without losing the business's data.

### Screenshots

&#91;3–4 screenshots with no customer or client data visible. The owner has agreed.\]

## Your answers (for reference)

Your answers are already worked into the sections above. Question 8 changed later: the site will be hosted on Vercel (see Decisions so far).

**Payroll system**

1. How does the university handle payroll now, without your system? What problems does that cause?
   1. The accounting office handles the payroll now manually through excel templates. It caused the reports to be delayed making the pay of part time employees delayed as well.
2. Roughly how many employees or faculty will it cover across the 10 campuses? Only give a number you actually know.
   1. More or less 1000 employees. composed of staffs and faculties.
3. Which hard problem can you explain best without looking at the code? Tell me what happened in your own words.
   1. One of the hard problems ive solved here is how late/undertime and times that are not part of the schedule will not be counted as hours worked.&#32;
4. Which features did your teammates build, and which did you build or take over? The portfolio has to be as accurate as the resume.
   1. I was initially assigned as the backend developer, so almost all the features was worked on by me. My teammates handled frontend, web design, and UX/UI.

**Wooden Bizarre**

5. What kind of business is it, and what does the system manage for them?
   1. Wooden bizarre is a woodworking business. The system helps the business manage its projects, job order distribution to workers, inventory, summarize profit, manage attendance through qr, and let clients track their orders.
6. Has the owner agreed to let you name the business, link the site and show screenshots?
   1. Yes
7. Have you added or changed any features since taking over?
   1. Yes, i refined the UI, added attendance system through QR, and the client order tracking system.

**Your site**

8. Do you want a custom domain (about ₱600–800 a year for a .com) or the free Vercel address for now?
9. Id like it free for now, if we can host it on cloudflare, that can be also.
