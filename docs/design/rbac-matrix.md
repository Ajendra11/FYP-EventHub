# EventHub — Role-Based Access Control (RBAC) Matrix (EVH-17)

Following Sandhu et al. (1996) and Proposal Figure 1 (Use Case Diagram), EventHub attaches permissions to **three internal roles** and enforces them at the **Express REST API layer** (`backend/src/config/roles.js` & `backend/src/middleware/auth.middleware.js`) rather than relying solely on UI hiding.

---

## Permission Matrix

| Permission | Description | `ORGANIZER_ADMIN` | `EVENT_COORDINATOR` | `FINANCE` |
| :--- | :--- | :---: | :---: | :---: |
| `events:manage` | Create, edit, and archive events | Yes | No | No |
| `users:manage` | View users and assign/update roles | Yes | No | No |
| `budget:read` | View event budgets and expenses | Yes | No | Yes |
| `budget:write` | Allocate budgets and record expenses | Yes | No | Yes |
| `reports:read` | Generate post-event reports & variance analytics | Yes | No | Yes |
| `guests:manage` | Manage guest directory & send invitations | Yes | Yes | No |
| `floorplan:manage` | Edit 2D drag-and-drop floor layouts | Yes | No | No |
| `floorplan:read` | View saved 2D floor layouts | Yes | Yes | No |
| `vendors:manage` | Manage vendors and assign tasks | Yes | Yes | No |
| `checkin:scan` | Scan QR codes & sync offline check-ins | Yes | Yes | No |

---

## Middleware Enforcement (`backend/src/middleware/auth.middleware.js`)

- `requireAuth` — Verifies the short-lived `httpOnly` JWT cookie (`eventhub_token`); rejects missing/expired tokens with **401 Unauthorized**.
- `requireRole(...allowedRoles)` — Restricts endpoints to specific role names (e.g. `GET /api/users` and `PATCH /api/users/:id/role` require `ORGANIZER_ADMIN`); rejects unauthorised roles with **403 Forbidden**.
- `requirePermission(...requiredPermissions)` — Verifies fine-grained capabilities mapped to the user's role; rejects missing permissions with **403 Forbidden**.
