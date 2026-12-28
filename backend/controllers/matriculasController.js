const db = require('../config/db');

async function listarMatriculas(req, res, next) {
  try {
    const [matriculas] = await db.query(`
      SELECT
        m.id,
        m.estudiante_id,
        m.curso_id,
        m.semestre,
        DATE_FORMAT(m.fecha, '%Y-%m-%d %H:%i:%s') AS fecha,
        m.estado,
        CONCAT(e.nombres, ' ', e.apellidos) AS estudiante,
        e.codigo AS codigo_estudiante,
        c.nombre AS curso,
        c.codigo AS codigo_curso
      FROM matriculas m
      INNER JOIN estudiantes e ON e.id = m.estudiante_id
      INNER JOIN cursos c ON c.id = m.curso_id
      ORDER BY m.fecha DESC, m.id DESC
    `);
    res.json(matriculas);
  } catch (error) {
    next(error);
  }
}

async function registrarMatricula(req, res, next) {
  try {
    const estudianteId = Number(req.body.estudiante_id);
    const cursoId = Number(req.body.curso_id);
    const semestre = typeof req.body.semestre === 'string' ? req.body.semestre.trim() : '';

    if (!Number.isInteger(estudianteId) || estudianteId <= 0 ||
        !Number.isInteger(cursoId) || cursoId <= 0 || !semestre) {
      return res.status(400).json({ mensaje: 'Selecciona un estudiante, un curso e indica el semestre académico.' });
    }

    const [estudiantes] = await db.execute('SELECT id FROM estudiantes WHERE id = ?', [estudianteId]);
    if (estudiantes.length === 0) {
      return res.status(404).json({ mensaje: 'El estudiante seleccionado no existe.' });
    }

    const [cursos] = await db.execute('SELECT id FROM cursos WHERE id = ?', [cursoId]);
    if (cursos.length === 0) {
      return res.status(404).json({ mensaje: 'El curso seleccionado no existe.' });
    }

    // La fecha y el estado se generan en MySQL mediante valores DEFAULT.
    const [resultado] = await db.execute(
      'INSERT INTO matriculas (estudiante_id, curso_id, semestre) VALUES (?, ?, ?)',
      [estudianteId, cursoId, semestre]
    );

    const [filas] = await db.execute(`
      SELECT m.id, m.estudiante_id, m.curso_id, m.semestre,
             DATE_FORMAT(m.fecha, '%Y-%m-%d %H:%i:%s') AS fecha,
             m.estado,
             CONCAT(e.nombres, ' ', e.apellidos) AS estudiante,
             c.nombre AS curso
      FROM matriculas m
      INNER JOIN estudiantes e ON e.id = m.estudiante_id
      INNER JOIN cursos c ON c.id = m.curso_id
      WHERE m.id = ?
    `, [resultado.insertId]);

    res.status(201).json({ mensaje: 'Matrícula registrada correctamente.', matricula: filas[0] });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ mensaje: 'Este estudiante ya está matriculado en ese curso durante ese semestre.' });
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ mensaje: 'El estudiante o el curso seleccionado no existe.' });
    }
    next(error);
  }
}

async function eliminarMatricula(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensaje: 'El identificador de matrícula no es válido.' });
    }

    const [resultado] = await db.execute('DELETE FROM matriculas WHERE id = ?', [id]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'No se encontró la matrícula que deseas eliminar.' });
    }

    res.json({ mensaje: 'Matrícula eliminada correctamente.' });
  } catch (error) {
    next(error);
  }
}

module.exports = { listarMatriculas, registrarMatricula, eliminarMatricula };
