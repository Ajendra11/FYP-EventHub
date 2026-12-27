const env = require('../config/env');
const { testConnection } = require('../config/db');

async function getHealth(req, res) {
  let database = 'connected';
  try {
    await testConnection();
  } catch {
    database = 'disconnected';
  }

  res.status(200).json({
    status: 'ok',
    service: 'eventhub-api',
    database,
    environment: env.nodeEnv,
    uptime: Number(process.uptime().toFixed(2)),
    timestamp: new Date().toISOString(),
  });
}

module.exports = { getHealth };
