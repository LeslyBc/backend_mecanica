'use strict'

var Servicios = require('../models/serviciomodel'); //Requerimos el modelo
var path = require('path'); //Requerimos el path
var fs = require('fs'); //Requerimos fs

var controller = {

    guardarBDD: function (req, res) {

        var servicio = new Servicios; // variable que almacena nuestro modelo
        var params = req.body; //Contexto de nuestra BDD

        servicio.nombre = params.nombre;
        servicio.categoria = params.categoria;
        servicio.descripcion = params.descripcion;
        servicio.precio = params.precio;
        servicio.foto = null;

        servicio.save()
            .then(servicioEnviado => {
                if (!servicioEnviado) return res.status(404).send({ message: 'No se guardó el servicio solicitado' });
                return res.status(200).send({ servicio: servicioEnviado });
            })
            .catch(err => {
                return res.status(500).send({ message: 'Los datos no se obtuvieron', error: err });

            });
    },

    subirFoto: function (req, res) {
        var servicioId = req.params.id;
        var fileName = 'Sin Foto';

        if (req.files) {
            var filePath = req.files.foto.path;
            var file_split = filePath.split('\\');
            var fileName = file_split[file_split.length - 1];

            var extSplit = fileName.split('\.');
            var fileExt = extSplit[extSplit.length - 1]

            if (fileExt == 'png' || fileExt == 'jpg' || fileExt == 'jpeg' || fileExt == 'gif') {
                Servicios.findByIdAndUpdate(servicioId, { foto: fileName }, { new: true })
                    .then(servicioSubido => {
                        if (!servicioSubido) {
                            fs.unlink(filePath, (unlinkErr) => {
                                return res.status(404).send({ message: 'El servicio no esta disponible' })
                            });
                        } else {
                            return res.status(200).send({ servicio: servicioSubido });
                        }
                    })
                    .catch(err => {
                        fs.unlink(filePath, (unlinkErr) => {
                            if (unlinkErr) console.error('Error al eliminar el archivo temporal', unlinkErr);
                            if (err.name === 'CastError') {
                                return res.status(404).send({ message: 'Formato Id no válido para este campo' })
                            }
                            return res.status(500).send({ message: 'Error al subir la foto o actualizarla' })
                        });
                    });
            } else {
                fs.unlink(filePath, (err) => {
                    if (err) console.error('Error al eliminar el archivo con ext no válida', err)
                    return res.status(200).send({ message: "La extensión no es válida, archivo eliminado" });
                });
            }

        } else {
            return res.status(400).send({ message: 'No se ha subido foto' });
        }
    },

    verFoto: function (req, res) {
        var file = req.params.foto;
        var path_file = path.join(__dirname, '../uploads', file);

        fs.stat(path_file, function (err, stats) {
            if (!err && stats.isFile()) {
                return res.sendFile(path.resolve(path_file));
            } else {
                return res.status(404).send({ message: 'La foto no esta disponible' });
            }
        });
    }
}

module.exports = controller;