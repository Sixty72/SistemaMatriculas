require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const estudiantesRoutes = require('./routes/estudiantes');
const cursosRoutes = require('./routes/cursos');
const matriculasRoutes = require('./routes/matriculas');

const app = express();
const PORT = Number(process.env.PORT || process.env.API_PORT || 3000);
const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Permite herramientas sin Origin (por ejemplo, curl) y desarrollo local.
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  }
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ mensaje: 'API del Sistema de Matrículas funcionando.' });
});

app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/cursos', cursosRoutes);
app.use('/api/matriculas', matriculasRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'La ruta solicitada no existe.' });
});

// Respuesta centralizada para errores inesperados.
app.use((error, req, res, next) => {
  console.error('Error en la API:', error);
  res.status(500).json({ mensaje: 'Error interno del servidor. Revisa la terminal de la API.' });
});

async function iniciarServidor() {
  try {
    const conexion = await db.getConnection();
    await conexion.ping();
    conexion.release();
    console.log('Conexión con MySQL establecida correctamente.');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`API escuchando en el puerto ${PORT}.`);
    });
  } catch (error) {
    console.error('No se pudo conectar con la base de datos. Verifica las variables de entorno y el servicio de base de datos.');
    console.error(error.message);
    process.exit(1);
  }
}

iniciarServidor();
