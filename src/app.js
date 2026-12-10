// Configure Express et branche les routes de l'application.
const express = require('express');
const path = require('path');
const top10Routes = require('./routes/top10Routes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/api', top10Routes);

module.exports = app;
