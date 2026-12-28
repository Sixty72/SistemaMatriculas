const db = require('../config/db');

async function listarEstudiantes(req, res, next) {
  try {
    const [estudiantes] = await db.query(
      'SELECT id, nombres, apellidos, codigo, correo FROM estudiantes ORDER BY apellidos, nombres'
    );
    res.json(estudiantes);
  } catch (error) {
    next(error);
  }
}

async function registrarEstudiante(req, res, next) {
  try {
    const { nombres, apellidos, codigo, correo } = req.body;

    if (![nombres, apellidos, codigo, correo].every((value) => typeof value === 'string' && value.trim())) {
      return res.status(400).json({ mensaje: 'Completa nombres, apellidos, código y correo.' });
    }

    const [resultado] = await db.execute(
      'INSERT INTO estudiantes (nombres, apellidos, codigo, correo) VALUES (?, ?, ?, ?)',
      [nombres.trim(), apellidos.trim(), codigo.trim(), correo.trim()]
    );

    const [filas] = await db.execute(
      'SELECT id, nombres, apellidos, codigo, correo FROM estudiantes WHERE id = ?',
      [resultado.insertId]
    );

    res.status(201).json({ mensaje: 'Estudiante registrado correctamente.', estudiante: filas[0] });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ mensaje: 'El código o correo ya está registrado.' });
    }
    next(error);
  }
}

module.exports = { listarEstudiantes, registrarEstudiante };
