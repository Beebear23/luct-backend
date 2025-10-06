const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',      // your postgres username
  host: 'localhost',
  database: 'Reporting LUCT appl',
  password: '2337',  // your postgres password
  port: 4321,
});

module.exports = pool;
