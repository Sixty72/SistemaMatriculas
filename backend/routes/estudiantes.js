const express = require('express');
const router = express.Router();
const controller = require('../controllers/estudiantesController');

router.get('/', controller.listarEstudiantes);
router.post('/', controller.registrarEstudiante);

module.exports = router;
