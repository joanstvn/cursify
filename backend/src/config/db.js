const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});

pool.on('connect', () => {
  console.log(' Conectado exitosamente a la base de datos Neon (PostgreSQL)');
});

pool.on('error', (err) => {
  console.error('❌ Error imprevisto en la conexión a Neon:', err.message);
});

module.exports = pool;
