// Choisit le provider demandé. Les routes ne connaissent pas les API externes.
const appleProvider = require('../providers/appleProvider');
const deezerProvider = require('../providers/deezerProvider');
const localProvider = require('../providers/localProvider');

async function getTop10(provider) {
  switch (provider) {
    case 'apple':
      return appleProvider.getTop10();
    case 'deezer':
      return deezerProvider.getTop10();
    case 'local':
      return localProvider.getTop10();
    default:
      throw new Error('PROVIDER_INCONNU');
  }
}

module.exports = { getTop10 };
