const express = require('express');
const router = express.Router();
const controller = require('../controllers/cursosController');

router.get('/', controller.listarCursos);

module.exports = router;
