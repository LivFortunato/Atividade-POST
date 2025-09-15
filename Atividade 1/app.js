const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");
const PORT = 8081;

app.use(express.json());

app.post("/usuarios/novo", (req, res) => {
  const { nome, email, senha } = req.body;

  const validacoes = [
    {
      condicao: !nome || !email || !senha,
      mensagem:
        "Os campos (nome, email, senha) precisam ser preenchidos obrigatoriamente.",
    },
    {
      condicao: nome && nome.length < 3,
      mensagem: "O nome deve ter no mínimo 3 caracteres.",
    },
    {
      condicao: email && !email.includes("@"),
      mensagem: "O email deve conter um @.",
    },
    {
      condicao: senha && senha.length < 4,
      mensagem: "A senha deve ter no mínimo 4 caracteres.",
    },
  ];

  const erroValidacao = validacoes.reduce((erroAcumulado, validacaoAtual) => {
   
    if (erroAcumulado) {
      return erroAcumulado;
    }
  
    if (validacaoAtual.condicao) {
      return validacaoAtual.mensagem;
    }
   
    return null;
  }, null); 

  if (erroValidacao) {
    return res.status(400).json({ erro: erroValidacao });
  }

  const novoUsuario = {
    nome,
    email,
    senha,
  };

  const usuariosPath = path.join(__dirname, "usuarios.json");
  let usuarios = [];

  try {
    const data = fs.readFileSync(usuariosPath, "utf8");
    usuarios = JSON.parse(data);
  } catch (error) {
    
  }

  usuarios.push(novoUsuario);

  try {
    fs.writeFileSync(usuariosPath, JSON.stringify(usuarios, null, 2));
    return res.status(201).json({
      mensagem: "Usuário criado com sucesso.",
      usuario: novoUsuario,
    });
  } catch (err) {
    return res.status(500).json({
      erro: "Erro ao salvar o usuário.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});