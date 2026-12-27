# EventHub — Sprint 2 Progress Report: Authentication (EVH-16) & RBAC (EVH-17)

| Field | Details |
| :--- | :--- |
| **Project Title** | EventHub: A Nepal-Focused Corporate Event Management System |
| **Module** | Project and Professionalism (6CS007) |
| **Student** | Ajendra Rai (`2501936`, Group `L5CG7`) |
| **Supervisor** | Kaushal Kishor Mishra |
| **Sprint** | Sprint 2 — Foundation, Budget & Offline Spike (Weeks 5–8) |
| **Date** | 2026/12/27 |
| **Jira Tickets** | `EVH-16` (User Authentication), `EVH-17` (Role-Based Access Control) — both **Done** |
| **Repository** | https://github.com/Ajendra11/FYP-EventHub (`develop` commits `d54f149`, `8a2e047`, `d122487`) |

---

## 1. Executive Summary

During Sprint 2, the core security foundation of **EventHub** was implemented, verified against a live **PostgreSQL 16** database, and integrated into both the Express REST API and Next.js frontend. Rather than relying on default configurations or UI-only restrictions, the implementation follows the evidence-based security practices justified in Proposal Section 2.2:

- **`bcrypt` password hashing** (cost factor 12) for resistance against dictionary and rainbow-table attacks (Skanda, Srivatsa & Premananda, 2022).
- **Short-lived (`15m`), `httpOnly` JWT cookies** (`SameSite=Lax`) to mitigate XSS token theft and long-lived token exposure (Mahindrakar & Pujeri, 2020; Yang et al., 2026).
- **API-level Role-Based Access Control (RBAC)** attaching permissions to roles rather than individual users (Sandhu et al., 1996).
- **Parameterised SQL queries (`$1, $2, ...`)** throughout the PostgreSQL layer to prevent SQL injection.

---

## 2. EVH-16: User Authentication

### Acceptance Criteria Verification

| Acceptance Criterion | Status | Implementation Evidence |
| :--- | :---: | :--- |
| User registration / account creation | Done | `POST /api/auth/register` (`backend/src/controllers/auth.controller.js`), `frontend/src/app/register/page.tsx` with Full Name, Organization Name, Work Email, Role, Password, and Confirm Password validation |
| User login | Done | `POST /api/auth/login` verifying credentials via `bcrypt.compare` + `frontend/src/app/login/page.tsx` |
| User logout | Done | `POST /api/auth/logout` clearing the `eventhub_token` `httpOnly` cookie + header logout button (`AuthNav.tsx`) |
| Securely hash passwords | Done | `bcryptjs` with `BCRYPT_ROUNDS = 12`; verified in DB tests that stored hashes start with `$2b$` and never plaintext |
| Protect authenticated routes | Done | `requireAuth` middleware (`backend/src/middleware/auth.middleware.js`) protecting `GET /api/auth/me` and all RBAC routes (returns `401 Unauthorized` when missing/invalid) |

### Database Schema (`users` Table)
Managed via idempotent SQL migrations (`001_create_users.sql` and `002_add_user_organization.sql`):
- `id` (`UUID`, primary key), `full_name`, `organization_name`, `email` (unique case-insensitive index), `password_hash`, `role` (`CHECK` constraint enforcing the 3 valid roles), `created_at`, `updated_at`.

### API Endpoints Delivered

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Validates input, rejects duplicate emails (`409`), hashes password, sets `httpOnly` JWT cookie (`201`) |
| `POST` | `/api/auth/login` | Public | Verifies credentials (`401` on mismatch), sets `httpOnly` JWT cookie (`200`) |
| `POST` | `/api/auth/logout` | Public | Clears `eventhub_token` cookie (`200`) |
| `GET` | `/api/auth/me` | Authenticated | Returns current user profile and effective RBAC permissions (`200` / `401`) |

---

## 3. EVH-17: Role-Based Access Control (RBAC)

### Acceptance Criteria Verification

| Acceptance Criterion | Status | Implementation Evidence |
| :--- | :---: | :--- |
| Define Organizer/Admin role | Done | `ORGANIZER_ADMIN` defined in `backend/src/config/roles.js` with full system permissions |
| Define Event Coordinator role | Done | `EVENT_COORDINATOR` defined with guest, vendor, floorplan-read, and QR check-in permissions |
| Define Finance role | Done | `FINANCE` defined with budget read/write and post-event reporting permissions |
| Implement role-checking middleware | Done | `requireRole(...roles)` and `requirePermission(...perms)` in `backend/src/middleware/auth.middleware.js` |
| Restrict unauthorised API access | Done | Returns `401` for unauthenticated calls and `403 Forbidden` (with required role/missing permissions) for unauthorised roles |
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

### Request Enforcement Flow

```mermaid
flowchart LR
    A["Client Request + httpOnly Cookie"] --> B{"requireAuth"}
    B -- "Missing / Expired JWT" --> C["401 Unauthorized"]
    B -- "Valid JWT" --> D{"requireRole / requirePermission"}
    D -- "Role Not Permitted" --> E["403 Forbidden"]
    D -- "Permitted" --> F["Controller + Parameterised SQL"]
    F --> G["200 / 201 JSON Response"]
```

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

## 4. Testing & CI Verification

All backend tests run automatically against a live PostgreSQL 16 database both locally (`NODE_ENV=test npm test`) and in **GitHub Actions CI** (`.github/workflows/ci.yml` with a `postgres:16-alpine` service container):

| Test Suite | Tests | Result | Key Assertions Verified |
| :--- | :---: | :---: | :--- |
| `tests/health.test.js` | 2 | Passed | `GET /api/health` returns `200` + `"database": "connected"`; unknown routes return `404` |
| `tests/auth.test.js` | 1 (8-step flow) | Passed | Unauth `401`, register `201`, `HttpOnly` cookie, bcrypt hash in DB, duplicate `409`, `/me` `200`, logout clears cookie, wrong password `401`, valid login `200` |
| `tests/rbac.test.js` | 4 | Passed | Unauth `401` on all RBAC routes; `ORGANIZER_ADMIN` full access + role update `200`; `EVENT_COORDINATOR` allowed coordinator (`200`) & denied admin/finance (`403`); `FINANCE` allowed finance (`200`) & denied admin/coordinator (`403`) |
| Frontend (`npm run lint && npm run build`) | Build + ESLint | Passed | 0 ESLint errors, TypeScript clean, all 11 Next.js routes compiled |

---

## 5. Critical Reflection & Next Steps

- **Security Hardening Note (for Sprint 6):** During Sprint 2 development and supervisor demos, the registration form allows selecting a role directly so each RBAC persona can be tested easily. Before production deployment (Sprint 6 hardening), self-registration will be restricted so privileged `ORGANIZER_ADMIN` accounts can only be assigned by an existing administrator via `PATCH /api/users/:id/role`.
- **Upcoming Sprint 2 Work:**
  1. **Budget & Expense Tracking Module** (schema, RBAC-protected API for `ORGANIZER_ADMIN` & `FINANCE`, automatic categorisation, variance alerts, UI, and unit tests).
  2. **Offline Check-in Proof-of-Concept Spike** (`IndexedDB` scan queue and automatic sync test).
  3. **Sprint 2 Review & Pull Request** merging `develop` into `main` for Milestone M2.
