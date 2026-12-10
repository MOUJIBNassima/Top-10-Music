// Déclare les adresses de l'API et associe chaque route à son contrôleur.
const express = require('express');
const top10Controller = require('../controllers/top10Controller');
const voteController = require('../controllers/voteController');

const router = express.Router();

router.get('/top10', top10Controller.getTop10);
router.post('/vote', voteController.vote);

module.exports = router;
