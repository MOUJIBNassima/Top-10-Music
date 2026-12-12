// ============================================================
// FICHIER : src/providers/localProvider.js
// Rôle    : Gère le classement local (en mémoire) et les votes.
// ============================================================

// Import des données de démonstration
const songs = require('../data/localSongs');

/**
 * getTop10 – Fonction synchrone
 * Trie les chansons par nombre de votes (décroissant)
 * et retourne les 10 premières avec un rang.
 */
function getTop10() {
  return [...songs]                          // Copie pour ne pas muter l'original
    .sort((a, b) => b.votes - a.votes)     // Tri décroissant
    .slice(0, 10)                            // Max 10 titres
    .map((song, index) => ({
      ...song,                               // On garde toutes les propriétés
      rang: index + 1                        // On ajoute le rang
    }));
}

/**
 * vote – Incrémente le compteur de votes d'une chanson
 * @param {number|string} songId  Identifiant de la chanson
 * @returns {Array|null}          Nouveau classement ou null si introuvable
 */
function vote(songId) {
  // Recherche de la chanson
  const song = songs.find(item => item.id === Number(songId));

  // Chanson introuvable
  if (!song) return null;

  // Incrémentation du vote
  song.votes += 1;

  // On retourne le classement actualisé
  return getTop10();
}

module.exports = { getTop10, vote };