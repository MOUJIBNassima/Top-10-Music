// Point d'entrée : démarre le serveur HTTP.
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Top 10 Music démarré sur http://localhost:${PORT}`);
});
