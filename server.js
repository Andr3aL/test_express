const express = require('express');
const usersRoutes = require('./routes/users');

// Crée une instance de l'application Express
const app = express();
app.use(express.json()); // Middleware pour parser le JSON dans les requêtes entrantes (on récupère les données)

const PORT = 4000;


// Route de base
app.get('/', (req, res) => {
  res.send('Bienvenue sur notre API Express!');
});

// Ajoute les routes correspondantes aux utilisateurs
app.use('/', usersRoutes);

// Lance le serveur
app.listen(PORT, () => {
  console.log(`Server Express en écoute sur http://localhost:${PORT}`);
});

