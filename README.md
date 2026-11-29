# EventHub

**EventHub: A Nepal-Focused Corporate Event Management System for Integrated Event Planning and Management**

Final Year Project — *Project and Professionalism (6CS007)*  
University of Wolverhampton / Herald College Kathmandu  
**Author:** Ajendra Rai (Student ID: `2501936`, Group: `L5CG7`)  
**Supervisor:** Kaushal Kishor Mishra  
**Reader:** Shiv Kumar Yadav

---

## Overview

EventHub is a three-tier web application designed for mid-to-large organizations in Nepal to plan, coordinate, and evaluate corporate events in one integrated platform — replacing fragmented spreadsheets, email threads, and manual paper check-in sheets.

### Core MVP Modules
1. **Budget & Expense Tracking** — Automatic categorisation and budget variance alerts.
2. **Guest Management** — Guest directory with CSV/Excel bulk import and duplicate handling.
3. **Invitations & RSVP** — Personalised emails (Nodemailer) and tokenised login-free RSVP links.
4. **QR-Based Attendance & Offline Check-In** — Browser QR scanning (`html5-qrcode`), client-side `IndexedDB` scan queue during network outages, automatic sync engine with conflict resolution, and live headcount via `Socket.io`.
5. **2D Floor Planning** — Drag-and-drop venue layout editor (`react-konva`).
6. **Post-Event Reporting** — Attendance rate, budget variance, and cost-per-attendee analytics.
7. **Supporting Systems** — Vendor coordination with read-only tokenised vendor links, and API-level Role-Based Access Control (Organizer/Admin, Event Coordinator, Finance).

---

## Tech Stack

- **Frontend:** Next.js, React, TailwindCSS, `react-konva`, `html5-qrcode`, `IndexedDB`
- **Backend:** Node.js, Express.js, `Socket.io`, Nodemailer, `bcrypt`, short-lived `httpOnly` JWTs
- **Database:** PostgreSQL
- **Deployment:** Vercel (frontend), Railway / Render (backend & database)
- **Project Management:** Single-developer Scrum (7 Sprints / 30 Weeks) tracked in Jira (`EH`)

---

## Repository Structure

```text
FYP1/
├── frontend/                  # Next.js + React + TailwindCSS app (Sprint 2+)
├── backend/                   # Node.js + Express + PostgreSQL + Socket.io API (Sprint 2+)
├── docs/
│   ├── scrum-board.md         # Product backlog & Sprint 1-7 breakdown
│   ├── jira-backlog-import.csv# Jira CSV backup
│   ├── sprint-logs/           # Weekly self-reviews, sprint goals, reviews & retrospectives
│   ├── design/                # Figma wireframes, PostgreSQL ERD, REST API spec
│   ├── research/              # Ethics/consent forms, interview scripts, baseline metrics
│   └── testing/               # Postman collections, test logs, user evaluation notes
└── .github/workflows/ci.yml   # Automated lint/test/build checks
```

---

## Git Branching Strategy

- `main` — Stable, demonstrable sprint increments (tagged `v0.1-sprint1`, `v0.2-sprint2`, etc.).
- `develop` — Active integration branch where completed features are merged and tested.
- `feature/<ticket-id>-<short-name>` — Short-lived feature branches linked to Jira keys (e.g., `feature/EH-21-auth-rbac`, `feature/EH-23-offline-spike`).

---

## Sprint Milestones

| Sprint | Weeks | Milestone | Focus |
| :--- | :--- | :--- | :--- |
| Sprint 1 | 1–4 | **M1** | Planning, Validation Interviews, Wireframes, ERD & API Spec |
| Sprint 2 | 5–8 | **M2** | Foundation, Auth/RBAC, Budget Module & Offline Check-in PoC |
| Sprint 3 | 9–12 | **M3** | Guest Management, CSV/Excel Import, Invitations & RSVP |
| Sprint 4 | 13–17 | **M4** | QR Attendance, IndexedDB Queue, Sync Engine & Live Dashboard |
| Sprint 5 | 18–21 | **M5** | 2D Floor Planner, Vendor Coordination & Role-Aware Dashboard |
| Sprint 6 | 22–26 | **M6** | Post-Event Reporting, Integration/E2E Tests & Security Hardening |
| Sprint 7 | 27–30 | **M7** | Deployment, Realistic Demo, User Evaluation & Final Delivery |
