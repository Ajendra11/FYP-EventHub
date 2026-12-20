const env = require('../config/env');

function getHealth(req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'eventhub-api',
    environment: env.nodeEnv,
    uptime: Number(process.uptime().toFixed(2)),
    timestamp: new Date().toISOString(),
  });
}

module.exports = { getHealth };
