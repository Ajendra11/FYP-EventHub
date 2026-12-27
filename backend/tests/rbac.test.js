const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const { query, closePool } = require('../src/config/db');
const { runMigrations } = require('../src/db/migrate');

const RUN_ID = Date.now();
const USERS = {
  admin: {
    fullName: 'RBAC Admin',
    email: `rbac-admin-${RUN_ID}@eventhub.local`,
    password: 'Password123!',
    role: 'ORGANIZER_ADMIN',
  },
  coordinator: {
    fullName: 'RBAC Coordinator',
    email: `rbac-coord-${RUN_ID}@eventhub.local`,
    password: 'Password123!',
    role: 'EVENT_COORDINATOR',
  },
  finance: {
    fullName: 'RBAC Finance',
    email: `rbac-finance-${RUN_ID}@eventhub.local`,
    password: 'Password123!',
    role: 'FINANCE',
  },
};

let server;
let baseUrl;
const cookies = {};
const ids = {};

function extractCookie(res) {
  const raw = res.headers.get('set-cookie');
  return raw ? raw.split(';')[0] : '';
}

async function registerTestUser(key) {
  const res = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(USERS[key]),
  });
  const body = await res.json();
  assert.equal(res.status, 201, `Failed registering ${key}: ${JSON.stringify(body)}`);
  cookies[key] = extractCookie(res);
  ids[key] = body.user.id;
  return body;
}

before(async () => {
  await runMigrations();
  server = app.listen(0);
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;

  await registerTestUser('admin');
  await registerTestUser('coordinator');
  await registerTestUser('finance');
});

after(async () => {
  await query('DELETE FROM users WHERE email = ANY($1::text[])', [
    Object.values(USERS).map((u) => u.email),
  ]);
  await new Promise((resolve) => server.close(resolve));
  await closePool();
});

test('Unauthenticated requests are rejected with 401 across RBAC endpoints', async () => {
  const paths = [
    '/api/rbac/matrix',
    '/api/rbac/check/admin',
    '/api/rbac/check/finance',
    '/api/rbac/check/coordinator',
    '/api/users',
  ];

  for (const p of paths) {
    const res = await fetch(`${baseUrl}${p}`);
    assert.equal(res.status, 401, `Expected 401 for unauthenticated GET ${p}`);
  }
});

test('ORGANIZER_ADMIN has access to admin, finance, coordinator, and user management endpoints', async () => {
  const headers = { Cookie: cookies.admin };

  assert.equal((await fetch(`${baseUrl}/api/rbac/check/admin`, { headers })).status, 200);
  assert.equal((await fetch(`${baseUrl}/api/rbac/check/finance`, { headers })).status, 200);
  assert.equal((await fetch(`${baseUrl}/api/rbac/check/coordinator`, { headers })).status, 200);

  const usersRes = await fetch(`${baseUrl}/api/users`, { headers });
  assert.equal(usersRes.status, 200);
  const usersBody = await usersRes.json();
  assert.ok(Array.isArray(usersBody.users) && usersBody.users.length >= 3);

  // Admin can update another user's role and restore it
  const promoteRes = await fetch(`${baseUrl}/api/users/${ids.coordinator}/role`, {
    method: 'PATCH',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'FINANCE' }),
  });
  assert.equal(promoteRes.status, 200);
  const promoteBody = await promoteRes.json();
  assert.equal(promoteBody.user.role, 'FINANCE');

  // Restore original role
  const restoreRes = await fetch(`${baseUrl}/api/users/${ids.coordinator}/role`, {
    method: 'PATCH',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'EVENT_COORDINATOR' }),
  });
  assert.equal(restoreRes.status, 200);
});

test('EVENT_COORDINATOR can access coordinator endpoints but is denied admin, finance, and user management (403)', async () => {
  const headers = { Cookie: cookies.coordinator };

  assert.equal((await fetch(`${baseUrl}/api/rbac/check/coordinator`, { headers })).status, 200);
  assert.equal((await fetch(`${baseUrl}/api/rbac/check/admin`, { headers })).status, 403);
  assert.equal((await fetch(`${baseUrl}/api/rbac/check/finance`, { headers })).status, 403);
  assert.equal((await fetch(`${baseUrl}/api/users`, { headers })).status, 403);

  const patchRes = await fetch(`${baseUrl}/api/users/${ids.finance}/role`, {
    method: 'PATCH',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'ORGANIZER_ADMIN' }),
  });
  assert.equal(patchRes.status, 403);
});

test('FINANCE can access finance endpoints but is denied admin, coordinator, and user management (403)', async () => {
  const headers = { Cookie: cookies.finance };

  assert.equal((await fetch(`${baseUrl}/api/rbac/check/finance`, { headers })).status, 200);
  assert.equal((await fetch(`${baseUrl}/api/rbac/check/admin`, { headers })).status, 403);
  assert.equal((await fetch(`${baseUrl}/api/rbac/check/coordinator`, { headers })).status, 403);
  assert.equal((await fetch(`${baseUrl}/api/users`, { headers })).status, 403);

  const patchRes = await fetch(`${baseUrl}/api/users/${ids.coordinator}/role`, {
    method: 'PATCH',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'ORGANIZER_ADMIN' }),
  });
  assert.equal(patchRes.status, 403);
});
