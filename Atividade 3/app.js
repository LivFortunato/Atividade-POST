const express = require('express');
const app = express();
const port = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {
  const numeros = req.body.numeros;

  if (!numeros) {
    return res.status(400).json({ erro: 'O corpo da requisição tem que conter uma array chamado "numeros".' });
  }

  if (!Array.isArray(numeros)) {
    return res.status(400).json({ erro: 'O valor de "numeros" deve ser um array.' });
  }

  const todosSaoNumericos = numeros.every(valor => typeof valor === 'number');
  if (!todosSaoNumericos) {
    return res.status(400).json({ erro: 'Os valores no array "numeros" tem ser numéricos.' });
  }


  const soma = numeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);


  res.status(200).json({ resultado: soma });
});


app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});