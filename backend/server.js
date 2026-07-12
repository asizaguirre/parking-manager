const express = require('express');
const cors = require('cors');
const Datastore = require('nedb-promises');
const axios = require('axios');
require('dotenv').config();

const app = express();
const db = Datastore.create({ filename: 'backend/dados.db', autoload: true });

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
  const { message, userId } = req.body;
  const ollamaUrl = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
  const modelName = process.env.OLLAMA_MODEL || 'llama3.2:3b';
  
  try {
    console.log(`[Backend] Enviando para o Ollama (${ollamaUrl}): "${message}"`);
    
    const response = await axios.post(`${ollamaUrl}/api/chat`, {
      model: modelName,
      messages: [{ role: 'user', content: message }],
      stream: false
    }, {
      headers: { 
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true'
      },
      timeout: 90000
    });

    const reply = response.data.message?.content || "Sem resposta do modelo.";
    
    let userRecord = await db.findOne({ userId });
    if (!userRecord) userRecord = { userId, history: [] };
    
    userRecord.history.push({ user: message, bot: reply });
    await db.update({ userId }, userRecord, { upsert: true });
    
    res.json({ reply });
  } catch (error) {
    console.error("[Backend Erro]: Falha na comunicação.");
    if (error.response) {
      console.error(`Status: ${error.response.status}`);
    } else {
      console.error("Erro:", error.message);
    }
    res.json({ reply: "Erro de conexão com o cérebro da IA." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando localmente na porta ${PORT}`));
