const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend ByteWave funcionando!');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server rodando na porta ${PORT}`));
