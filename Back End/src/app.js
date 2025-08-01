
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/ultracine', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Erro ao conectar MongoDB:', err));

app.get('/api/filmes', (req, res) => {
  res.json([{ titulo: 'Filme Exemplo' }]);
});

app.listen(3001, () => console.log('Back-end rodando na porta 3001'));