const express = require('express');
const router = express.Router();
const controller = require('../controllers/matriculasController');

router.get('/', controller.listarMatriculas);
router.post('/', controller.registrarMatricula);
router.delete('/:id', controller.eliminarMatricula);

module.exports = router;
