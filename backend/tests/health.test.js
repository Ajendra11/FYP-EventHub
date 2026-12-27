const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const { closePool } = require('../src/config/db');

after(async () => {
  await closePool();
});

test('GET /api/health returns 200 and service metadata', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'eventhub-api');
    assert.ok(['connected', 'disconnected'].includes(body.database));
    assert.equal(typeof body.timestamp, 'string');
    assert.equal(typeof body.uptime, 'number');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET /api/unknown returns 404 JSON error', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/unknown`);
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.status, 'error');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
