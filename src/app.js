// ============================================================
// FICHIER : src/app.js
// Rôle    : Configure Express et branche les routes.
// ============================================================

const express = require('express');
const path = require('path');

// Import des routes de l'API
const top10Routes = require('./routes/top10Routes');

// Création de l'instance Express
const app = express();

// -------------------------------------------------------
// Middlewares
// -------------------------------------------------------

// Parse le corps des requêtes JSON (nécessaire pour POST /api/vote)
app.use(express.json());

// Sert les fichiers statiques (HTML, CSS, JS frontend)
// depuis le dossier "public"
app.use(express.static(path.join(__dirname, '..', 'public')));

// Monte les routes de l'API sous le préfixe /api
// Exemple : /api/top10  et  /api/vote
app.use('/api', top10Routes);

// Export de l'application pour pouvoir la démarrer dans server.js
module.exports = app;