// ============================================================
// FICHIER : public/js/api.js
// Rôle    : Communiquer avec le backend HTTP (fetch + async/await).
// ============================================================

/**
 * getTop10 – Récupère le classement depuis le serveur
 * @param {string} provider  'apple' | 'deezer' | 'local'
 * @returns {Promise<Array>} Tableau de chansons
 */
async function getTop10(provider) {

  // fetch() retourne une Promise → on utilise await
  const response = await fetch(
    `/api/top10?provider=${encodeURIComponent(provider)}`
  );

  // response.json() parse le corps de la réponse en objet JS
  const data = await response.json();

  // Si le serveur a renvoyé une erreur (4xx / 5xx)
  if (!response.ok) {
    throw new Error(data.erreur || 'Impossible de charger le classement.');
  }

  return data;
}

/**
 * sendVote – Envoie un vote au serveur
 * @param {number|string} songId
 * @returns {Promise<Array>} Nouveau classement
 */
async function sendVote(songId) {

  const response = await fetch('/api/vote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: songId })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.erreur || 'Le vote a échoué.');
  }

  return data;
}