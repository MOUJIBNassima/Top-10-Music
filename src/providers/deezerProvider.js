// Provider 2 : récupère et normalise le Top 10 Deezer.
const URL = 'https://api.deezer.com/chart/0/tracks?limit=10';

async function getTop10() {
  const response = await fetch(URL, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`Deezer : erreur HTTP ${response.status}`);

  const data = await response.json();
  if (!Array.isArray(data.data)) throw new Error('Réponse Deezer invalide');

  return data.data.slice(0, 10).map((song, index) => ({
    id: String(song.id),
    rang: index + 1,
    titre: song.title,
    artiste: song.artist.name,
    image: song.album.cover_medium,
    lien: song.link
  }));
}

module.exports = { getTop10 };
