# EventHub — Sprint 2 Progress Report: Database (EVH-15), Authentication (EVH-16) & RBAC (EVH-17)

| Field | Details |
| :--- | :--- |
| **Project Title** | EventHub: A Nepal-Focused Corporate Event Management System |
| **Module** | Project and Professionalism (6CS007) |
| **Student** | Ajendra Rai (`2501936`, Group `L5CG7`) |
| **Supervisor** | Kaushal Kishor Mishra |
| **Sprint** | Sprint 2 — Foundation, Budget & Offline Spike (Weeks 5–8) |
| **Date** | 2026/12/27 |
| **Jira Tickets** | `EVH-15` (PostgreSQL Database), `EVH-16` (User Authentication), `EVH-17` (Role-Based Access Control) — all **Done** |
| **Repository** | https://github.com/Ajendra11/FYP-EventHub (`develop` commits `d54f149`, `8a2e047`, `d122487`) |

---

## 1. Executive Summary

During Sprint 2, the complete database and security foundation of **EventHub** was implemented, verified against a live **PostgreSQL 16** database, and integrated across the Node.js/Express REST API and Next.js frontend. All engineering decisions follow the evidence-based security practices justified in Proposal Section 2.2:

- **PostgreSQL 16 with parameterised SQL (`$1, $2, ...`)** and idempotent SQL migrations to prevent SQL injection and guarantee reproducible schema setup.
- **`bcrypt` password hashing** (cost factor 12) for resistance against dictionary and rainbow-table attacks (Skanda, Srivatsa & Premananda, 2022).
- **Short-lived (`15m`), `httpOnly` JWT cookies** (`SameSite=Lax`) to mitigate XSS token theft and long-lived token exposure (Mahindrakar & Pujeri, 2020; Yang et al., 2026).
- **API-level Role-Based Access Control (RBAC)** attaching permissions to roles rather than individual users (Sandhu et al., 1996).

---

## 2. EVH-15: Set Up PostgreSQL Database

### Acceptance Criteria Verification

| Acceptance Criterion | Status | Implementation Evidence |
| :--- | :---: | :--- |
| Create the EventHub database | Done | Installed and started PostgreSQL 16 locally (`brew services start postgresql@16`), created the `eventhub` database, and added `docker-compose.yml` (`postgres:16-alpine`) for cross-platform reproducibility |
| Configure the database connection | Done | Configured `pg` connection `Pool` (`backend/src/config/db.js`) with `max: 10`, timeout guards, parameterised `query()` helper, `testConnection()`, and graceful `closePool()` |
| Set up database environment variables | Done | Configured `DATABASE_URL` in `backend/.env.example`, `backend/.env` (gitignored), and `backend/src/config/env.js` |
| Test database connectivity | Done | Verified via `npm run db:check` (`backend/src/db/check.js`), live `"database": "connected"` status in `GET /api/health`, and automated `backend/tests/health.test.js` |
| Document the initial database configuration | Done | Documented setup, environment variables, scripts, and initial schema in `docs/design/database-setup.md` |

### Migrations & Database Scripts
- **Migration Runner (`backend/src/db/migrate.js`):** Tracks applied SQL files in `schema_migrations` inside transactions.
  - `001_create_users.sql` — creates `users` table (`UUID` primary key via `pgcrypto`, unique case-insensitive email index, role `CHECK` constraint).
  - `002_add_user_organization.sql` — adds `organization_name` column for corporate tenant context.
- **Scripts (`backend/package.json`):** `npm run db:check`, `npm run db:migrate`, and `NODE_ENV=test npm test`.

---

## 3. EVH-16: User Authentication

### Acceptance Criteria Verification

| Acceptance Criterion | Status | Implementation Evidence |
| :--- | :---: | :--- |
| User registration / account creation | Done | `POST /api/auth/register` (`backend/src/controllers/auth.controller.js`) + `frontend/src/app/register/page.tsx` (Full Name, Organization Name, Work Email, Role, Password, Confirm Password) |
| User login | Done | `POST /api/auth/login` verifying credentials via `bcrypt.compare` + `frontend/src/app/login/page.tsx` |
| User logout | Done | `POST /api/auth/logout` clearing the `eventhub_token` `httpOnly` cookie + header logout control (`AuthNav.tsx`) |
| Securely hash passwords | Done | `bcryptjs` with 12 salt rounds; verified in DB tests that stored hashes start with `$2b$` and never plaintext |
| Protect authenticated routes | Done | `requireAuth` middleware (`backend/src/middleware/auth.middleware.js`) protecting `GET /api/auth/me` and all RBAC routes (`401 Unauthorized` when missing/invalid) |

### API Endpoints Delivered

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Validates input, rejects duplicate emails (`409`), hashes password, sets `httpOnly` JWT cookie (`201`) |
| `POST` | `/api/auth/login` | Public | Verifies credentials (`401` on mismatch), sets `httpOnly` JWT cookie (`200`) |
| `POST` | `/api/auth/logout` | Public | Clears `eventhub_token` cookie (`200`) |
| `GET` | `/api/auth/me` | Authenticated | Returns current user profile and effective RBAC permissions (`200` / `401`) |

---

## 4. EVH-17: Role-Based Access Control (RBAC)

### Acceptance Criteria Verification

| Acceptance Criterion | Status | Implementation Evidence |
| :--- | :---: | :--- |
| Define Organizer/Admin role | Done | `ORGANIZER_ADMIN` defined in `backend/src/config/roles.js` with full system permissions |
| Define Event Coordinator role | Done | `EVENT_COORDINATOR` defined with guest, vendor, floorplan-read, and QR check-in permissions |
| Define Finance role | Done | `FINANCE` defined with budget read/write and post-event reporting permissions |
| Implement role-checking middleware | Done | `requireRole(...roles)` and `requirePermission(...perms)` in `backend/src/middleware/auth.middleware.js` |
| Restrict unauthorised API access | Done | Returns `401` for unauthenticated calls and `403 Forbidden` for unauthorised roles |
| Test permissions for each role | Done | Automated integration test suite (`backend/tests/rbac.test.js`) exercising all 3 roles + unauthenticated requests |

### Role-Permission Matrix

| Permission | `ORGANIZER_ADMIN` | `EVENT_COORDINATOR` | `FINANCE` |
| :--- | :---: | :---: | :---: |
| `events:manage` | Yes | No | No |
| `users:manage` | Yes | No | No |
| `budget:read` / `budget:write` | Yes | No | Yes |
| `reports:read` | Yes | No | Yes |
| `guests:manage` | Yes | Yes | No |
| `floorplan:manage` | Yes | No | No |
| `floorplan:read` | Yes | Yes | No |
| `vendors:manage` | Yes | Yes | No |
| `checkin:scan` | Yes | Yes | No |

### RBAC-Protected Endpoints Delivered

| Method | Endpoint | Allowed Roles / Permission |
| :--- | :--- | :--- |
| `GET` | `/api/rbac/matrix` | Any authenticated user (`requireAuth`) |
| `GET` | `/api/users` | `ORGANIZER_ADMIN` only |
| `PATCH` | `/api/users/:id/role` | `ORGANIZER_ADMIN` only |
| `GET` | `/api/rbac/check/admin` | `users:manage` (`ORGANIZER_ADMIN`) |
| `GET` | `/api/rbac/check/finance` | `budget:write` (`ORGANIZER_ADMIN`, `FINANCE`) |
| `GET` | `/api/rbac/check/coordinator` | `checkin:scan` (`ORGANIZER_ADMIN`, `EVENT_COORDINATOR`) |

---

## 5. Testing & Continuous Integration Evidence

All backend tests execute against a live PostgreSQL 16 database locally (`NODE_ENV=test npm test`) and in **GitHub Actions CI** (`.github/workflows/ci.yml` with a `postgres:16-alpine` service container):

| Check / Test Suite | Scope | Result | Key Assertions Verified |
| :--- | :---: | :---: | :--- |
| `npm run db:check` & `db:migrate` | PostgreSQL 16 | Passed | Connected to `eventhub`, applied `001_create_users.sql` & `002_add_user_organization.sql` |
| `tests/health.test.js` | 2 tests | Passed | `GET /api/health` returns `200` + `"database": "connected"`; unknown routes return `404` |
| `tests/auth.test.js` | 1 suite (8 steps) | Passed | Unauth `401`, register `201`, `HttpOnly` cookie, bcrypt hash in DB, duplicate `409`, `/me` `200`, logout clears cookie, wrong password `401`, valid login `200` |
| `tests/rbac.test.js` | 4 tests | Passed | Unauth `401` on all RBAC routes; `ORGANIZER_ADMIN` full access + role update `200`; `EVENT_COORDINATOR` `200`/`403`; `FINANCE` `200`/`403` |
| Frontend Lint & Build | 11 routes | Passed | 0 ESLint errors, TypeScript clean, Next.js production build succeeded |

---

## 6. Critical Reflection & Next Steps

- **Planned Security Hardening (Sprint 6):** During Sprint 2 development and supervisor demos, the registration form allows selecting a role directly so each RBAC persona can be tested easily. Before production deployment (Sprint 6), self-registration will be restricted so privileged `ORGANIZER_ADMIN` roles can only be assigned by an existing administrator via `PATCH /api/users/:id/role`.
- **Upcoming Sprint 2 Work:**
  1. **Budget & Expense Tracking Module** (schema, RBAC-protected API for `ORGANIZER_ADMIN` & `FINANCE`, automatic categorisation, variance alerts, UI, and unit tests).
  2. **Offline Check-in Proof-of-Concept Spike** (`IndexedDB` scan queue and automatic sync test).
  3. **Sprint 2 Review & Pull Request** merging `develop` into `main` for Milestone M2.
