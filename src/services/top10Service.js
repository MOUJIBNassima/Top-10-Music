// ============================================================
// FICHIER : src/services/top10Service.js
// Rôle    : Choisit le bon provider selon le paramètre reçu.
//           Les routes et contrôleurs ne connaissent pas les APIs externes.
// ============================================================

const appleProvider  = require('../providers/appleProvider');
const deezerProvider = require('../providers/deezerProvider');
const localProvider  = require('../providers/localProvider');

/**
 * getTop10 – Fonction asynchrone
 *
 * Elle retourne directement la Promise du provider choisi.
 * Le contrôleur fera await sur cette Promise.
 */
async function getTop10(provider) {

  switch (provider) {

    case 'apple':
      // AppleProvider.getTop10() est async → retourne une Promise
      return appleProvider.getTop10();

    case 'deezer':
      // DeezerProvider.getTop10() est async → retourne une Promise
      return deezerProvider.getTop10();

    case 'local':
      // LocalProvider.getTop10() est synchrone,
      // mais on peut le retourner dans une fonction async
      return localProvider.getTop10();

    default:
      // Provider non reconnu → on lance une erreur métier
      throw new Error('PROVIDER_INCONNU');
  }
}

module.exports = { getTop10 };