const express = require('express');
const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
  res.send('Bienvenue sur notre API Express!');
});

app.listen(PORT, () => {
  console.log(`Server Express en écoute sur http://localhost:${PORT}`);
});