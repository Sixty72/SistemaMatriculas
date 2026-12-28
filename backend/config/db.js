const mysql = require('mysql2/promise');

// Pool de conexiones para MySQL/MariaDB local o TiDB Cloud.
// TiDB Cloud Starter requiere TLS cuando se usa su endpoint público.
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sistema_matriculas',
  ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 5),
  queueLimit: 0,
  dateStrings: true
});

module.exports = pool;
