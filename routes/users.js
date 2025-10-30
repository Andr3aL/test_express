const express = require('express');
const router = express.Router();

// Route pour obtenir les informations de l'utilisateur
router.get('/users', (req, res) => {
  
  // Logique pour obtenir les informations de l'utilisateur
  res.json({"Messages :": "user routes"});
});

router.post('/users', (req, res) => {
  console.log(req.body);
  users.push(req.body);
  // Logique pour créer un nouvel utilisateur
  res.json({"Message": "User bien ajouté !"});
});

module.exports = router;
