'use strict'

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var ServiciosSchema = Schema({

    nombre: String,
    categoria: String,
    descripcion: String,
    precio: String,
    foto: String

})

module.exports = mongoose.model('Servicios', ServiciosSchema);