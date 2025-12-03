var express = require('express');
var bodyParser = require('body-parser');
var app = express();
const cors = require('cors');

var servicios_routes = require('./routes/servicioroute')

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use('/', servicios_routes);

module.exports = app;