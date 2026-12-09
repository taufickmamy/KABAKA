
const app = require('./app');

const startServer = async () => {
  try {
    const pool = require('./config/database');
    const PORT = process.env.PORT || 3000;

    // Vérifier la connexion PostgreSQL
    await pool.query('SELECT NOW()');

    console.log('Connexion à PostgreSQL réussie.');

    // Démarrer le serveur
    app.listen(PORT, () => {
      console.log(`KABAKA API démarrée sur le port ${PORT}`);
    });

  } catch (error) {
    console.error('Erreur de démarrage :', error.message);
    process.exit(1);
  }
};

startServer();
