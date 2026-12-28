const db = require('../config/db');

async function listarCursos(req, res, next) {
  try {
    const [cursos] = await db.query(
      'SELECT id, nombre, codigo, creditos FROM cursos ORDER BY nombre'
    );
    res.json(cursos);
  } catch (error) {
    next(error);
  }
}

module.exports = { listarCursos };
