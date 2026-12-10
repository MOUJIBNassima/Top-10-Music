// Provider 1 : récupère et normalise le Top 10 Apple Music RSS.
const URL = 'https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json';

async function getTop10() {
  const response = await fetch(URL, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`Apple RSS : erreur HTTP ${response.status}`);

  const data = await response.json();
  return data.feed.results.slice(0, 10).map((song, index) => ({
    id: String(song.id),
    rang: index + 1,
    titre: song.name,
    artiste: song.artistName,
    image: song.artworkUrl100,
    lien: song.url
  }));
}

module.exports = { getTop10 };
