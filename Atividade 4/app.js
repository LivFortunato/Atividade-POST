const express = require('express');
const app = express();
const port = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {
  const { numeros } = req.body;

  if (!Array.isArray(numeros)) {
    return res.status(400).json({ error: "O corpo da requisição deve conter um array de números." });
  }

  const soma = numeros.reduce((acumulador, valorAtual) => {
    if (typeof valorAtual === 'number') {
      return acumulador + valorAtual;
    }
    return acumulador;
  }, 0); 

  res.json({ soma: soma });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});