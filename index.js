'use strict'

var mongoose = require('mongoose');
var port = '3600';

mongoose.promise = global.Promise;

var app = require('./app');

mongoose.connect('mongodb://localhost:27017/enderezadaPintura')
    .then(() => {
        console.log('Conexión exitosa!');

        app.listen(port, () => {
            console.log('Haz conectado la BDD con eficiencia :3')
        })
    })
    .catch(err => console.log(err));