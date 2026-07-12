const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Agente Simulado (funciona sem Ollama)
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  const lowerMsg = message.toLowerCase();

  let reply = "Olá! Sou o Alexandre, gestor do EstacionaFácil. Como posso te ajudar hoje?";

  if (lowerMsg.includes("vaga") || lowerMsg.includes("alugar")) {
    reply = "Ótimo! Temos vagas cobertas a partir de R$ 290/mês. Quer que eu te mostre as opções disponíveis? Posso te enviar fotos e o contrato.";
  } 
  else if (lowerMsg.includes("lavar") || lowerMsg.includes("lava")) {
    reply = "Perfeito! Pacote lava-rápido semanal sai por R$ 89. Quer incluir no pacote da vaga?";
  } 
  else if (lowerMsg.includes("preço") || lowerMsg.includes("quanto")) {
    reply = "Temos planos a partir de R$ 290 (coberta). Qual tipo de vaga você prefere?";
  } 
  else if (lowerMsg.includes("olá") || lowerMsg.includes("oi")) {
    reply = "Olá! Que bom te ver por aqui. Em que posso te ajudar hoje?";
  }

  res.json({ reply });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT} - Modo Simulado`));
