// ============================================================
// FICHIER : src/controllers/voteController.js
// Rôle    : Traite les votes du classement local.
// ============================================================

const localProvider = require('../providers/localProvider');

/**
 * vote – Fonction synchrone
 *
 * Pourquoi pas async ?
 *   → Le provider local travaille uniquement en mémoire.
 *   → Aucun appel réseau → pas besoin d'await.
 */
function vote(req, res) {

  // req.body.id vient du JSON envoyé par le frontend
  // (grâce au middleware express.json())
  const songs = localProvider.vote(req.body.id);

  // Si la chanson n'existe pas → 404
  if (!songs) {
    return res.status(404).json({
      erreur: 'Chanson introuvable.'
    });
  }

  // Succès → on renvoie le nouveau classement trié
  // res.json() sérialise le tableau et envoie la réponse
  res.json(songs);
}

module.exports = { vote };