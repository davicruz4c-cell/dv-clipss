const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    nome: "DV Clipss",
    status: "Servidor funcionando!"
  });
});

app.post("/gerar-clipes", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      erro: "Envie o link do vídeo."
    });
  }

  res.json({
    mensagem: "Link recebido! O processamento de IA ainda precisa ser conectado.",
    clipes: []
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`DV Clipss rodando na porta ${PORT}`);
});
