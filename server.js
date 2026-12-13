const express = require('express');
const compression = require('compression');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const cache = { maxAge: '1d' };

// Compacta as respostas com GZIP
app.use(compression());

// Só as pastas públicas do site. A raiz do projeto não é servida, então
// server.js, package.json e node_modules não ficam acessíveis pelo navegador.
app.use('/assets', express.static(path.join(__dirname, 'assets'), cache));
app.use('/css', express.static(path.join(__dirname, 'css'), cache));
app.use('/scripts', express.static(path.join(__dirname, 'scripts'), cache));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.listen(PORT, () => {
  console.log(`Site rodando em http://localhost:${PORT}`);
});
