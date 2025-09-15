const express = require("express");
const app = express();
const PORT = 8081;


app.use(express.json());


app.post("/alunos/notas", (req, res) => {
  const { nome, notaUm, notaDois, notaTres, notaQuatro } = req.body;


  if (!nome || notaUm === undefined || notaDois === undefined || notaTres === undefined || notaQuatro === undefined) {
    return res.status(400).json({
      erro: "Corpo da requisição inválido. Certifique-se de enviar 'nome' e as notas (nota1, nota2, etc.).",
    });
  }


  const somaDasNotas = notaUm + notaDois + notaTres + notaQuatro;
  const media = somaDasNotas / 4;


  const situacao = media >= 6 ? "APROVADO" : "REPROVADO";


  res.json({
    nome: nome,
    media: media.toFixed(2),
    situacao: situacao,
  });
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
