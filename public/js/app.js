// ============================================================
// FICHIER : public/js/app.js
// Rôle    : Coordonne les événements et appelle les fonctions
//           de l'interface (api.js + musicView.js).
// ============================================================

// Récupération des éléments du DOM
const providerSelect = document.getElementById('provider');
const message        = document.getElementById('message');
const musicList      = document.getElementById('liste');

/**
 * loadRanking – Charge le classement selon le provider choisi
 */
async function loadRanking() {
  message.textContent = 'Chargement du classement...';
  musicList.replaceChildren();          // Vide la liste

  try {
    // await getTop10() → on attend la réponse du serveur
    const songs = await getTop10(providerSelect.value);

    // Affichage des chansons
    displaySongs(songs, providerSelect.value);
    message.textContent = '';

  } catch (error) {
    message.textContent = error.message;
  }
}

/**
 * handleVote – Gère le clic sur le bouton "Voter"
 */
async function handleVote(songId) {
  try {
    // await sendVote() → on attend la confirmation du serveur
    const songs = await sendVote(songId);

    // Mise à jour de l'affichage avec le nouveau classement
    displaySongs(songs, 'local');
    message.textContent = 'Votre vote a été pris en compte.';

  } catch (error) {
    message.textContent = error.message;
  }
}

// -------------------------------------------------------
// Écouteurs d'événements
// -------------------------------------------------------

// Changement de source (Apple / Deezer / Local)
providerSelect.addEventListener('change', loadRanking);

// Clic sur un bouton "Voter"
musicList.addEventListener('click', event => {
  const button = event.target.closest('.vote-button');
  if (button) {
    handleVote(button.dataset.songId);
  }
});

// Chargement initial au démarrage de la page
loadRanking();