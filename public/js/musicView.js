// ============================================================
// FICHIER : public/js/musicView.js
// Rôle    : Construire et afficher les chansons dans la page.
// ============================================================

/**
 * displaySongs – Affiche la liste des chansons
 * @param {Array}  songs     Tableau de chansons
 * @param {string} provider  'apple' | 'deezer' | 'local'
 */
function displaySongs(songs, provider) {

  const list  = document.getElementById('liste');
  const count = document.getElementById('count');

  // Vide la liste actuelle
  list.replaceChildren();

  // Affiche le nombre de titres
  count.textContent = `${songs.length} titre${songs.length > 1 ? 's' : ''}`;

  // Calcul du maximum de votes (pour la barre de progression)
  const maxVotes = Math.max(...songs.map(song => song.votes || 0), 1);

  // Création d'un élément <li> pour chaque chanson
  songs.forEach(song => {

    const item = document.createElement('li');
    item.className = 'music-item';

    // ----- Rang -----
    const rank = document.createElement('span');
    rank.className = 'rank';
    rank.textContent = String(song.rang).padStart(2, '0');
    item.append(rank);

    // ----- Image de couverture -----
    if (song.image) {
      const cover = document.createElement('img');
      cover.className = 'cover';
      cover.src = song.image;
      cover.alt = `Pochette de ${song.titre}`;
      cover.loading = 'lazy';
      item.append(cover);
    } else {
      // Placeholder si pas d'image (cas local)
      const coverPlaceholder = document.createElement('div');
      coverPlaceholder.className = 'cover cover-placeholder';
      coverPlaceholder.textContent = '♫';
      item.append(coverPlaceholder);
    }

    // ----- Titre + Artiste -----
    const details = document.createElement('div');
    details.className = 'song-details';

    const title = document.createElement('strong');
    title.className = 'song-title';
    title.textContent = song.titre;

    const artist = document.createElement('span');
    artist.className = 'artist';
    artist.textContent = song.artiste;

    details.append(title, artist);

    // Barre de progression des votes (uniquement pour le provider local)
    if (song.votes !== undefined) {
      const progress = document.createElement('div');
      progress.className = 'vote-progress';

      const bar = document.createElement('div');
      bar.className = 'vote-progress-fill';
      bar.style.width = `${(song.votes / maxVotes) * 100}%`;

      progress.append(bar);
      details.append(progress);
    }

    item.append(details);

    // ----- Actions (Vote ou Lien Écouter) -----
    if (provider === 'local') {
      // Bouton Voter + compteur
      const actions = document.createElement('div');
      actions.className = 'song-actions';

      const voteCount = document.createElement('span');
      voteCount.className = 'vote-count';
      voteCount.textContent = `${song.votes} votes`;

      const voteButton = document.createElement('button');
      voteButton.className = 'vote-button';
      voteButton.type = 'button';
      voteButton.textContent = 'Voter';
      voteButton.dataset.songId = song.id;   // Stocke l'id pour le vote

      actions.append(voteCount, voteButton);
      item.append(actions);

    } else if (song.lien) {
      // Lien vers Apple / Deezer
      const listenLink = document.createElement('a');
      listenLink.className = 'listen-link';
      listenLink.href = song.lien;
      listenLink.target = '_blank';
      listenLink.rel = 'noopener noreferrer';
      listenLink.textContent = 'Écouter';
      item.append(listenLink);
    }

    // Ajout de l'élément à la liste
    list.append(item);
  });
}