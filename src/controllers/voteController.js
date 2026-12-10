// Contrôleur HTTP : traite les votes du classement local.
const localProvider = require('../providers/localProvider');

function vote(req, res) {
  const songs = localProvider.vote(req.body.id);

  if (!songs) {
    return res.status(404).json({ erreur: 'Chanson introuvable.' });
  }

  res.json(songs);
}

module.exports = { vote };
