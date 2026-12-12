// ============================================================
// FICHIER : src/controllers/top10Controller.js
// Rôle    : Traite la requête HTTP GET du classement.
// ============================================================

const top10Service = require('../services/top10Service');

/**
 * getTop10 – Fonction asynchrone
 *
 * Pourquoi async ?
 *   → On doit attendre (await) le résultat du service,
 *     qui lui-même attend des appels HTTP externes (Apple / Deezer).
 *
 * async  = permet d'utiliser le mot-clé await à l'intérieur
 * await  = attend qu'une Promise soit résolue sans bloquer Node.js
 */
async function getTop10(req, res) {

  // Récupération du paramètre de requête (?provider=...)
  // Valeur par défaut : 'local'
  const provider = req.query.provider || 'local';

  try {
    // -------------------------------------------------------
    // await : on attend que le service ait fini de récupérer
    // les chansons (appel réseau possible)
    // -------------------------------------------------------
    const songs = await top10Service.getTop10(provider);

    // -------------------------------------------------------
    // res.json(songs)
    //   → Convertit le tableau JS en JSON
    //   → Définit le header Content-Type: application/json
    //   → Envoie la réponse HTTP et termine la requête
    // -------------------------------------------------------
    res.json(songs);

  } catch (error) {

    // Cas 1 : provider inconnu (erreur métier)
    if (error.message === 'PROVIDER_INCONNU') {
      // res.status(400).json(...) → code HTTP 400 + corps JSON
      return res.status(400).json({
        erreur: `Provider inconnu : ${provider}`
      });
    }

    // Cas 2 : erreur d'API externe (Apple / Deezer indisponible)
    console.error(`[${provider}]`, error.message);

    // 502 Bad Gateway = le serveur intermédiaire a reçu une mauvaise réponse
    res.status(502).json({
      erreur: `${provider} est momentanément indisponible.`
    });
  }
}

// Export de la fonction pour qu'elle soit utilisable dans les routes
module.exports = { getTop10 };