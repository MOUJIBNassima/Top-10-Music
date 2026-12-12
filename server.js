// ============================================================
// FICHIER : server.js
// Rôle    : Point d'entrée de l'application.
//           Démarre le serveur HTTP Express.
// ============================================================

// On importe l'application Express configurée dans src/app.js
const app = require('./src/app');

// Port d'écoute : variable d'environnement ou 3000 par défaut
const PORT = process.env.PORT || 3000;

// Démarrage du serveur
// '0.0.0.0' permet d'accepter les connexions depuis l'extérieur (Docker, etc.)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Top 10 Music démarré sur http://localhost:${PORT}`);
});