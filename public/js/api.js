// Responsabilité : communiquer avec le backend HTTP.
async function getTop10(provider) {
  const response = await fetch(`/api/top10?provider=${encodeURIComponent(provider)}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.erreur || 'Impossible de charger le classement.');
  return data;
}

async function sendVote(songId) {
  const response = await fetch('/api/vote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: songId })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.erreur || 'Le vote a échoué.');
  return data;
}
