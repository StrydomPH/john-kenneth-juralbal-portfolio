---
title: "University of Rizal System Payroll System"
summary: "A payroll system that all 10 campuses of the University of Rizal System will use to compute pay for about 1,000 faculty and staff from their schedules and attendance."
role: "Backend developer on a team from March 2026, building almost all of the features while teammates handled the frontend and UI/UX design; now the sole developer."
stack: ["React", "Node.js", "Express", "PostgreSQL"]
status: "In development"
statusNote: "Private repository"
startDate: "2026-03"
featured: true
order: 1
images: []
---

## The problem

The university's accounting office computes payroll by hand using Excel templates. The reports take a long time to finish, which delays pay, especially for part-time employees. This system is built to compute pay directly from imported schedules and attendance, replacing that manual work.

## What it does

- **Four account types with role-based access:** admin, HR, accounting and employee, each with its own screens and permissions.
- **Schedule and attendance import:** reads faculty schedules and attendance records from PDF files with a custom parser, so HR doesn't retype them.
- **Payroll computation:** matches each employee's teaching schedule against their attendance logs to compute gross pay, withholding tax and late deductions.
- **Archiving and reports:** archives payroll records monthly, re-archives a month when its attendance is edited, and saves finalized payroll reports as snapshots that can't change later.
- **Payroll history:** HR and employees can each view past payroll records.

## A hard problem I solved

Only time inside an employee's scheduled hours should count as hours worked. Late arrivals, undertime, and time logged outside the schedule must not be paid. I handled this by matching each attendance log against the employee's schedule for that day and counting only the time where the two overlap. One edge case was the day of the week: attendance is stored as timestamps with time zones (PostgreSQL's TIMESTAMPTZ), so each log's day had to be worked out in the right time zone before it could be matched against that day's schedule.

## What I learned

I started this project as a beginner in React, Node.js and PostgreSQL. It taught me to design records that must stay correct over time, like archived and finalized payroll, and to turn messy real-world input such as PDF schedules into data a program can use.
