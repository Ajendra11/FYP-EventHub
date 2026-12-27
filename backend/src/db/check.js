const { testConnection, closePool } = require('../config/db');

testConnection()
  .then((info) => {
    console.log('PostgreSQL connection verified:', info);
    return closePool();
  })
  .catch((err) => {
    console.error('PostgreSQL connection failed:', err.message);
    process.exit(1);
  });
