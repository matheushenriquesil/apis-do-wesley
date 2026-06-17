const express = require("express");
const app = express();

app.use(express.json());

let usuarios = [
  { id: 1, nome: "Ana" },
  { id: 2, nome: "João" }
];

// GET todos
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// GET por id
app.get("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }

  res.json(usuario);
});

// POST
app.post("/usuarios", (req, res) => {
  const novo = {
    id: usuarios.length + 1,
    nome: req.body.nome
  };

  usuarios.push(novo);
  res.status(201).json(novo);
});

// PUT
app.put("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }

  usuario.nome = req.body.nome;
  res.json(usuario);
});

// DELETE
app.delete("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  usuarios = usuarios.filter(u => u.id !== id);

  res.json({ mensagem: "Removido" });
});

app.listen(3000, () => {
  console.log("Rodando na porta 3000");
});
