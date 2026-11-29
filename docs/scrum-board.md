# EventHub — Scrum Board & Product Backlog

**Project:** EventHub: A Nepal-Focused Corporate Event Management System  
**Student:** Ajendra Rai (2501936)  
**Supervisor:** Kaushal Kishor Mishra  
**Methodology:** Single-Developer Scrum (7 Sprints / 30 Weeks)  
**Estimation Scale:** `S` (Small: 1–2 days), `M` (Medium: 3–5 days), `L` (Large: 1–2 weeks)

---

## Active Board — Sprint 1 (Weeks 1–4): Planning & Design (Milestone M1)

| To Do | In Progress | In Review / Testing | Done |
| :--- | :--- | :--- | :--- |
| **EH-103** Ethics & informed consent forms (`S`) | **EH-101** Repo, branching strategy & CI setup (`S`) | | **EH-100** Project proposal submitted (`M`) |
| **EH-104** Validation interviews & spreadsheet baseline (`M`) | **EH-102** Jira Scrum board & WBS backlog setup (`S`) | | |
| **EH-105** Figma wireframes for all roles & token links (`L`) | | | |
| **EH-106** PostgreSQL Database ERD (`M`) | | | |
| **EH-107** REST API specification & RBAC matrix (`M`) | | | |

---

## Epics Overview

| Epic ID | Epic Name | Priority | Target Sprint(s) | Milestone |
| :--- | :--- | :--- | :--- | :--- |
| **EP-1** | Planning, Research & System Design | Must-Have | Sprint 1 | M1 (Wk 4) |
| **EP-2** | Core Foundation, Auth/RBAC & Budget Module | Must-Have | Sprint 2 | M2 (Wk 8) |
| **EP-3** | Guest Management, Invitations & RSVP | Must-Have | Sprint 3 | M3 (Wk 12) |
| **EP-4** | QR Attendance & Offline-Capable Check-In | Must-Have | Sprint 2 (PoC), Sprint 4 | M4 (Wk 17) |
| **EP-5** | 2D Floor Planning, Vendors & Dashboard | Must-Have | Sprint 5 | M5 (Wk 21) |
| **EP-6** | Post-Event Reporting, Testing & Security | Must-Have | Sprint 6 | M6 (Wk 26) |
| **EP-7** | Deployment, Evaluation & Final Delivery | Must-Have | Sprint 7 | M7 (Wk 30) |
| **EP-8** | Cross-Cutting Academic & Process Tasks | Must-Have | Sprints 1–7 | Ongoing |
| **EP-9** | Stretch Goals (3D Preview & AI Forecasting) | Stretch | Sprint 6 (Contingency) | Optional |

---

## Full Sprint-by-Sprint Product Backlog

### Sprint 1 (Weeks 1–4) — Planning & Design (`M1`)
- [x] **EH-100** Finalise and submit 6CS007 Project Proposal (`M`) — *EP-1*
- [ ] **EH-101** Set up GitHub repository, folder structure (`frontend/`, `backend/`, `docs/`), branching strategy (`main`, `develop`, `feature/*`), and CI (`S`) — *EP-1*
- [ ] **EH-102** Configure Jira Scrum board, epics, and Work Breakdown Structure (WBS) (`S`) — *EP-1*
- [ ] **EH-103** Draft ethics & informed consent forms for interviews and user evaluation (`S`) — *EP-1*
- [ ] **EH-104** Conduct validation interviews with organizers & record manual/spreadsheet baseline metrics (Objective 1) (`M`) — *EP-1*
- [ ] **EH-105** Design Figma wireframes for internal roles (Organizer/Admin, Event Coordinator, Finance) and public links (Guest RSVP, Vendor) (`L`) — *EP-1*
- [ ] **EH-106** Design PostgreSQL Database ERD covering all 6 modules + vendors + offline check-in fields (`M`) — *EP-1*
- [ ] **EH-107** Write REST API specification including request/response schemas and RBAC rules (`M`) — *EP-1*
- [ ] **EH-108** Sprint 1 Review (demo M1 to supervisor) & Retrospective (`S`) — *EP-1*

### Sprint 2 (Weeks 5–8) — Foundation, Budget & Offline Spike (`M2`)
- [ ] **EH-201** Scaffold Next.js (TailwindCSS) frontend and Express.js + PostgreSQL backend (`S`) — *EP-2*
- [ ] **EH-202** Implement PostgreSQL schema migrations and seed scripts (`M`) — *EP-2*
- [ ] **EH-203** Implement authentication (`bcrypt` password hashing + short-lived `httpOnly` JWT) and API-level RBAC middleware (`L`) — *EP-2*
- [ ] **EH-204** Build Budget & Expense Tracking API (automatic categorisation, variance alerts) + unit tests (`L`) — *EP-2*
- [ ] **EH-205** Build Budget & Expense Tracking UI (`M`) — *EP-2*
- [ ] **EH-206** Offline Check-in Spike: Build IndexedDB scan queue PoC and verify offline-to-online sync (`M`) — *EP-4*
- [ ] **EH-207** Sprint 2 Review & Retrospective (`S`) — *EP-2*

### Sprint 3 (Weeks 9–12) — Guests, Invitations & RSVP (`M3`)
- [ ] **EH-301** Build Guest Management CRUD API & UI (`M`) — *EP-3*
- [ ] **EH-302** Implement CSV/Excel guest list import with duplicate detection (`M`) — *EP-3*
- [ ] **EH-303** Build tokenised login-free RSVP generation & expiry logic + unit tests (`M`) — *EP-3*
- [ ] **EH-304** Integrate Nodemailer (Gmail SMTP) for personalised email invitations & reminders (`M`) — *EP-3*
- [ ] **EH-305** Build public Guest RSVP page and live guest status tracking view (`M`) — *EP-3*
- [ ] **EH-306** Sprint 3 Review & Retrospective (`S`) — *EP-3*

### Sprint 4 (Weeks 13–17) — QR Attendance & Offline Check-In (`M4`)
- [ ] **EH-401** Implement unique QR code generation per confirmed guest (`S`) — *EP-4*
- [ ] **EH-402** Build browser-based QR scanner using `html5-qrcode` (`M`) — *EP-4*
- [ ] **EH-403** Implement full IndexedDB offline queue & automatic background sync engine (`L`) — *EP-4*
- [ ] **EH-404** Implement duplicate/conflict resolution logic + unit tests (`M`) — *EP-4*
- [ ] **EH-405** Build real-time Check-in Dashboard using Socket.io (`M`) — *EP-4*
- [ ] **EH-406** Execute simulated network-interruption-then-sync testing on mobile/tablet (Objective 4) (`M`) — *EP-4*
- [ ] **EH-407** Sprint 4 Review & Retrospective (`S`) — *EP-4*

### Sprint 5 (Weeks 18–21) — Floor Plan, Vendors & Dashboard (`M5`)
- [ ] **EH-501** Build 2D drag-and-drop Floor Planner using `react-konva` with save/load JSON layout (`L`) — *EP-5*
- [ ] **EH-502** Build Vendor Coordination module (vendors, costs, tasks) (`M`) — *EP-5*
- [ ] **EH-503** Build tokenised read-only Vendor link view (`S`) — *EP-5*
- [ ] **EH-504** Build role-aware Dashboard tailored to Organizer/Admin, Event Coordinator, and Finance (`M`) — *EP-5*
- [ ] **EH-505** Sprint 5 Review & Retrospective (`S`) — *EP-5*

### Sprint 6 (Weeks 22–26) — Reporting, Integration & Hardening (`M6`)
- [ ] **EH-601** Build Post-Event Reporting module (attendance rate, budget variance, cost-per-attendee, export) (`L`) — *EP-6*
- [ ] **EH-602** Run full REST API integration testing via Postman (including auth/RBAC failure cases) (`M`) — *EP-6*
- [ ] **EH-603** Run end-to-end system testing across full event lifecycle (budget -> invite -> RSVP -> check-in -> report) (`M`) — *EP-6*
- [ ] **EH-604** Security review & hardening (RBAC audit, parameterised queries, secrets check) (`M`) — *EP-6*
- [ ] **EH-605** *(Stretch / Contingency)* 3D floor-plan preview or AI budget/attendance forecasting — only if ahead of schedule (`L`) — *EP-9*
- [ ] **EH-606** Sprint 6 Review & Retrospective (`S`) — *EP-6*

### Sprint 7 (Weeks 27–30) — Deployment, Evaluation & Delivery (`M7`)
- [ ] **EH-701** Deploy frontend to Vercel and backend + PostgreSQL to Railway/Render (`M`) — *EP-7*
- [ ] **EH-702** Run realistic corporate event demo scenario & user evaluation sessions with testers (Objectives 5–6) (`L`) — *EP-7*
- [ ] **EH-703** Analyse evaluation results against Sprint 1 spreadsheet baseline (`M`) — *EP-7*
- [ ] **EH-704** Record demonstration video, prepare presentation slides, and submit final FYP report (`L`) — *EP-7*

### Cross-Cutting Academic & Process Tasks
- [ ] **EH-801** Draft full Literature Review (Weeks 5–10) (`L`) — *EP-8*
- [ ] **EH-802** Recruit beta testers from mid-to-large Nepali organizations with MeroEvent support (Weeks 19–24) (`M`) — *EP-8*
- [ ] **EH-803** Write Final Project Report & compile sprint/test evidence (Weeks 22–30) (`L`) — *EP-8*
- [ ] **EH-804** Weekly self-reviews: progress, next tasks, blockers (Weeks 1–30) (`S`) — *EP-8*
