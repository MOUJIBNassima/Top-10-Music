// Contrôleur HTTP : traite la demande GET du classement.
const top10Service = require('../services/top10Service');

async function getTop10(req, res) {
  const provider = req.query.provider || 'local';

  try {
    const songs = await top10Service.getTop10(provider);
    res.json(songs);
  } catch (error) {
    if (error.message === 'PROVIDER_INCONNU') {
      return res.status(400).json({ erreur: `Provider inconnu : ${provider}` });
    }

    console.error(`[${provider}]`, error.message);
    res.status(502).json({ erreur: `${provider} est momentanément indisponible.` });
  }
}

module.exports = { getTop10 };
