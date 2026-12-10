// Provider 3 : gère le classement local et les votes.
const songs = require('../data/localSongs');

function getTop10() {
  return [...songs]
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 10)
    .map((song, index) => ({ ...song, rang: index + 1 }));
}

function vote(songId) {
  const song = songs.find(item => item.id === Number(songId));
  if (!song) return null;

  song.votes += 1;
  return getTop10();
}

module.exports = { getTop10, vote };
