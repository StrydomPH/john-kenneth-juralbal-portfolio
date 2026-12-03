---
title: "Wooden Bizarre Management System"
summary: "Runs a woodworking business's projects, job orders, inventory, QR attendance and client order tracking. I deployed it to an Ubuntu server and maintain it alone."
role: "Deployment, now sole maintainer"
stack: ["React", "Node.js", "PostgreSQL", "Nginx"]
stackDetails: "React, Node.js, Express, PostgreSQL · Ubuntu 22.04, Nginx, PM2, Let's Encrypt"
status: "Live"
statusNote: "Sole maintainer"
startDate: "2026-04"
liveUrl: "https://woodenbizarre.tech"
featured: true
order: 2
images: []
---

## What the system does

Wooden Bizarre is a woodworking business. The system manages its projects, distributes job orders to workers, tracks inventory, summarizes profit, records worker attendance through QR codes, and lets clients track their orders.

## What I did

- **Deployed it to production** on an Ubuntu 22.04 VPS: SSH access, UFW firewall, Nginx as a reverse proxy, PM2 to keep the Node.js server running, PostgreSQL, Let's Encrypt SSL and the domain's DNS.
- **Fixed deployment problems,** including file permission errors, a failing Certbot DNS challenge, and a frontend calling the wrong API path.
- **Keep it running:** redeploy new versions, resolve Git conflicts on the server, and change the live database schema without losing the business's data.
- **Added features after taking over:** QR-code attendance for workers and client order tracking, plus a refined UI.

## A hard problem I solved

After deploying, the frontend called the API with the wrong path prefix, so its requests didn't match the routes Nginx forwards to the Node.js server. I fixed the prefix in the frontend's API settings so every request reached the backend. Fixing it meant following the whole path a request takes: from the browser, through Nginx, to the Node.js server that PM2 keeps running.

## What I learned

Running a system that a real business depends on taught me how a web app actually reaches its users, and to be careful in production. I learned to redeploy safely, resolve Git conflicts on the server, configure CORS correctly, and change the live database schema without losing the business's data.
