# EventHub — PostgreSQL Database Configuration (EVH-15)

## Overview
EventHub uses **PostgreSQL 16** as its primary relational database, connected from the Node.js/Express backend via the official `pg` connection pool (`backend/src/config/db.js`). All queries use **parameterised SQL (`$1, $2, ...`)** to prevent SQL injection (Proposal Section 2.3.5).

---

## Environment Variables (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and configure:

```env
PORT=5001
NODE_ENV=development
CLIENT_URL=http://localhost:3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/eventhub
JWT_SECRET=change-me-in-local-env
JWT_EXPIRES_IN=15m
```

> **Security note:** `backend/.env` is listed in `.gitignore` and must never be committed to Git.

---

## Local Setup Options

### Option A: Homebrew PostgreSQL 16 (macOS)
```bash
brew install postgresql@16
brew services start postgresql@16
/opt/homebrew/opt/postgresql@16/bin/createdb eventhub
```

### Option B: Docker Compose (Any OS)
```bash
docker compose up -d postgres
```

---

## Database Scripts (run inside `backend/`)

| Command | Purpose |
| :--- | :--- |
| `npm run db:check` | Verifies live PostgreSQL connectivity and prints server version & current database |
| `npm run db:migrate` | Runs pending SQL migrations in `src/db/migrations/` (tracked via `schema_migrations`) |
| `npm test` | Runs automated API, database health, and authentication integration tests |

---

## Initial Schema (`001_create_users.sql`)

| Column | Type | Constraints |
| :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `full_name` | `VARCHAR(120)` | `NOT NULL` |
| `email` | `VARCHAR(255)` | `NOT NULL UNIQUE` |
| `password_hash` | `TEXT` | `NOT NULL` (`bcrypt` hashed, cost 12) |
| `role` | `VARCHAR(30)` | `NOT NULL CHECK (role IN ('ORGANIZER_ADMIN', 'EVENT_COORDINATOR', 'FINANCE'))` |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT NOW()` |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT NOW()` |
