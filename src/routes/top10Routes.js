// ============================================================
// FICHIER : src/routes/top10Routes.js
// Rôle    : Déclare les adresses de l'API et les lie aux contrôleurs.
// ============================================================

const express = require('express');

// Import des contrôleurs
const top10Controller = require('../controllers/top10Controller');
const voteController  = require('../controllers/voteController');

// Création d'un routeur Express
const router = express.Router();

// -------------------------------------------------------
// GET /api/top10?provider=apple|deezer|local
// -------------------------------------------------------
// router.get() est l'équivalent de app.get() mais sur un routeur.
// Quand on fait app.use('/api', router), la route devient /api/top10.
router.get('/top10', top10Controller.getTop10);

// -------------------------------------------------------
// POST /api/vote
// Corps attendu : { "id": 3 }
// -------------------------------------------------------
router.post('/vote', voteController.vote);

// Export du routeur
module.exports = router;