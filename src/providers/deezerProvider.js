// ============================================================
// FICHIER : src/providers/deezerProvider.js
// Rôle    : Récupère et normalise le Top 10 Deezer.
// ============================================================

const URL = 'https://api.deezer.com/chart/0/tracks?limit=10';

/**
 * getTop10 – Fonction asynchrone (même logique que AppleProvider)
 */
async function getTop10() {

  // 1. Appel HTTP asynchrone
  const response = await fetch(URL, {
    signal: AbortSignal.timeout(10000)
  });

  if (!response.ok) {
    throw new Error(`Deezer : erreur HTTP ${response.status}`);
  }

  // 2. Parse JSON
  const data = await response.json();

  // Vérification de la structure de la réponse
  if (!Array.isArray(data.data)) {
    throw new Error('Réponse Deezer invalide');
  }

  // 3. Normalisation vers le format commun
  return data.data
    .slice(0, 10)
    .map((song, index) => ({
      id:      String(song.id),
      rang:    index + 1,
      titre:   song.title,
      artiste: song.artist.name,
      image:   song.album.cover_medium,
      lien:    song.link
    }));
}

module.exports = { getTop10 };