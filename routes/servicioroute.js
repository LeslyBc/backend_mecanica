'use strict'

var express = require('express');

var ServicioController = require('../controllers/serviciocontroller');

var router = express.Router();

var multiparty = require('connect-multiparty');

var multipartyMiddleware = multiparty({ uploadDir: './uploads' });

//Endpoints

//Enviar información del formulario

router.post('/enviarDatosServicio', ServicioController.guardarBDD);
router.post('/subirFoto/:id', multipartyMiddleware, ServicioController.subirFoto);
router.get('/verFoto/:foto', multipartyMiddleware, ServicioController.verFoto)

module.exports = router;