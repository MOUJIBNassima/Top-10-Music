// ============================================================
// FICHIER : src/providers/appleProvider.js
// Rôle    : Récupère et normalise le Top 10 Apple Music (RSS).
// ============================================================

// URL de l'API RSS Apple Music (Top 10 des titres les plus joués aux USA)
const URL = 'https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json';

/**
 * getTop10 – Fonction asynchrone
 *
 * Étapes :
 *   1. fetch()          → appel HTTP (retourne une Promise)
 *   2. response.json()  → parse le corps de la réponse en objet JS
 *   3. map()            → normalise les données vers un format unique
 */
async function getTop10() {

  // -------------------------------------------------------
  // 1. Appel HTTP asynchrone avec timeout de 10 secondes
  // -------------------------------------------------------
  const response = await fetch(URL, {
    signal: AbortSignal.timeout(10000)
  });

  // Vérification du code HTTP
  if (!response.ok) {
    throw new Error(`Apple RSS : erreur HTTP ${response.status}`);
  }

  // -------------------------------------------------------
  // 2. response.json()
  //    → Méthode asynchrone qui lit le corps de la réponse
  //      et le convertit en objet JavaScript
  // -------------------------------------------------------
  const data = await response.json();

  // -------------------------------------------------------
  // 3. Normalisation
  //    On transforme la structure Apple vers un format commun
  //    à tous les providers (id, rang, titre, artiste, image, lien)
  // -------------------------------------------------------
  return data.feed.results
    .slice(0, 10)                     // On garde max 10 titres
    .map((song, index) => ({
      id:      String(song.id),
      rang:    index + 1,
      titre:   song.name,
      artiste: song.artistName,
      image:   song.artworkUrl100,
      lien:    song.url
    }));
}

module.exports = { getTop10 };