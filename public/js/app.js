// Responsabilité : coordonner les événements et les fonctions de l'interface.
const providerSelect = document.getElementById('provider');
const message = document.getElementById('message');
const musicList = document.getElementById('liste');

async function loadRanking() {
  message.textContent = 'Chargement du classement...';
  musicList.replaceChildren();

  try {
    const songs = await getTop10(providerSelect.value);
    displaySongs(songs, providerSelect.value);
    message.textContent = '';
  } catch (error) {
    message.textContent = error.message;
  }
}

async function handleVote(songId) {
  try {
    const songs = await sendVote(songId);
    displaySongs(songs, 'local');
    message.textContent = 'Votre vote a été pris en compte.';
  } catch (error) {
    message.textContent = error.message;
  }
}

providerSelect.addEventListener('change', loadRanking);

musicList.addEventListener('click', event => {
  const button = event.target.closest('.vote-button');
  if (button) handleVote(button.dataset.songId);
});

loadRanking();
