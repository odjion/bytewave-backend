// server.js
require('dotenv').config(); // opcional, só se usar .env localmente
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// rota raiz (teste)
app.get('/', (req, res) => {
  res.send('Servidor ByteWave ativo 🚀');
});

// rota /scan (simulada)
app.get('/scan', (req, res) => {
  res.json({
    success: true,
    message: 'Scan simulado concluído!',
    data: {
      ip: '8.8.8.8',
      status: 'malicious',
      threatLevel: 'high'
    }
  });
});

// porta (compatível com Render e local)
const PORT = process.env.PORT || 5000;
app.listen
