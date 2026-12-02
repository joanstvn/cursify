const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal para verificar que el backend está corriendo
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: '🚀 Backend de Cursify / t3_react funcionando correctamente.',
    endpoints: {
      health: 'GET /api/health',
      login: 'POST /api/auth/login',
      register: 'POST /api/auth/register',
    },
    frontendNote: 'Para ver la aplicación web abre el frontend en http://localhost:5173',
  });
});

// Endpoint de prueba y salud de conexión a Neon
app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS current_time;');
    res.json({
      status: 'ok',
      message: 'Backend conectado exitosamente a Neon PostgreSQL',
      serverTime: result.rows[0].current_time,
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'No se pudo conectar a la base de datos Neon. Revisa DATABASE_URL en backend/.env',
      error: error.message,
    });
  }
});

// Rutas principales de autenticación
app.use('/api/auth', authRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` Servidor Backend ejecutándose en http://localhost:${PORT}`);
  console.log(` Endpoint de Login:    POST http://localhost:${PORT}/api/auth/login`);
  console.log(` Endpoint de Register: POST http://localhost:${PORT}/api/auth/register`);
  console.log(` Estado / Neon Test:  GET  http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
