const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const { query, closePool } = require('../src/config/db');
const { runMigrations } = require('../src/db/migrate');

const TEST_EMAIL = `auth-test-${Date.now()}@eventhub.local`;
const TEST_PASSWORD = 'EventHub2026!';

let server;
let baseUrl;

function extractCookie(res) {
  const raw = res.headers.get('set-cookie');
  if (!raw) return '';
  return raw.split(';')[0];
}

before(async () => {
  await runMigrations();
  server = app.listen(0);
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await query('DELETE FROM users WHERE LOWER(email) = LOWER($1)', [TEST_EMAIL]);
  await new Promise((resolve) => server.close(resolve));
  await closePool();
});

test('Auth lifecycle: register (bcrypt + httpOnly cookie), duplicate check, me, logout, login', async () => {
  // 1. Unauthenticated access to protected route is blocked
  const unauthRes = await fetch(`${baseUrl}/api/auth/me`);
  assert.equal(unauthRes.status, 401);

  // 2. Register a new user
  const regRes = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Test Organizer',
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
      role: 'ORGANIZER_ADMIN',
    }),
  });
  const regBody = await regRes.json();
  assert.equal(regRes.status, 201);
  assert.equal(regBody.status, 'ok');
  assert.equal(regBody.user.email, TEST_EMAIL);
  assert.equal(regBody.user.role, 'ORGANIZER_ADMIN');
  assert.equal(regBody.user.password_hash, undefined);

  const setCookieHeader = regRes.headers.get('set-cookie') || '';
  assert.match(setCookieHeader, /HttpOnly/i);
  const cookie = extractCookie(regRes);
  assert.ok(cookie.startsWith('eventhub_token='));

  // 3. Verify password is stored as a bcrypt hash, never plaintext
  const dbUser = await query('SELECT password_hash FROM users WHERE email = $1', [
    TEST_EMAIL,
  ]);
  assert.equal(dbUser.rows.length, 1);
  assert.notEqual(dbUser.rows[0].password_hash, TEST_PASSWORD);
  assert.match(dbUser.rows[0].password_hash, /^\$2[aby]\$/);

  // 4. Duplicate email registration returns 409
  const dupRes = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Duplicate User',
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
    }),
  });
  assert.equal(dupRes.status, 409);

  // 5. Protected route /api/auth/me succeeds with cookie
  const meRes = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Cookie: cookie },
  });
  const meBody = await meRes.json();
  assert.equal(meRes.status, 200);
  assert.equal(meBody.user.email, TEST_EMAIL);

  // 6. Logout clears auth cookie
  const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: cookie },
  });
  assert.equal(logoutRes.status, 200);
  const clearedCookie = logoutRes.headers.get('set-cookie') || '';
  assert.match(clearedCookie, /eventhub_token=;/);

  // 7. Login rejects wrong password (401)
  const badLoginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: TEST_EMAIL,
      password: 'WrongPassword123!',
    }),
  });
  assert.equal(badLoginRes.status, 401);

  // 8. Login succeeds with valid password and issues new httpOnly cookie
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
    }),
  });
  const loginBody = await loginRes.json();
  assert.equal(loginRes.status, 200);
  assert.equal(loginBody.user.email, TEST_EMAIL);
  assert.match(loginRes.headers.get('set-cookie') || '', /HttpOnly/i);
});
