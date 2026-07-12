const express = require('express');
const cors = require('cors');
const Datastore = require('nedb-promises');
const axios = require('axios');
require('dotenv').config();

const app = express();
const db = Datastore.create({ filename: 'backend/dados.db', autoload: true });
const parkingDb = Datastore.create({ filename: 'backend/estacionamento.db', autoload: true });

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/parking', async (req, res) => {
  const { parkingName, cnpj, slots, services } = req.body;
  try {
    const record = { parkingName, cnpj, slots, services, updatedAt: new Date() };
    await parkingDb.update({ cnpj }, record, { upsert: true });
    res.json({ success: true, message: "Conhecimento do estacionamento integrado com sucesso para o Al-ex!" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao salvar dados de mercado." });
  }
});

app.post('/api/chat', async (req, res) => {
  const { message, userId } = req.body;
  const ollamaUrl = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
  
  try {
    const parkingData = await parkingDb.findOne({});
    let contextPrompt = `Você é o Al-ex, um agente especialista financeiro e de mercado baseado na Arquitetura Agent K.\n`;
    
    if (parkingData) {
      contextPrompt += `Contexto do Cliente Atual:\nEstacionamento: ${parkingData.parkingName}\nVagas: ${parkingData.slots}\nServiços Atuais: ${JSON.stringify(parkingData.services)}\n\n`;
    }
    contextPrompt += `Use o contexto acima para responder à dúvida do usuário com foco em otimização financeira e análise de mercado:\nUsuário: ${message}`;

    console.log(`[Al-ex RAG] Processando inteligência local...`);
    
    const response = await axios.post(`${ollamaUrl}/api/chat`, {
      model: process.env.OLLAMA_MODEL || 'llama3.2:3b',
      messages: [{ role: 'user', content: contextPrompt }],
      stream: false
    }, {
      headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
      timeout: 90000
    });

    const reply = response.data.message?.content || "Estou processando os dados de mercado.";
    res.json({ reply });
  } catch (error) {
    console.error("[Al-ex Erro]:", error.message);
    res.json({ reply: "Tive um problema ao ler os dados do RAG local." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Al-ex ativo na porta ${PORT}`));
