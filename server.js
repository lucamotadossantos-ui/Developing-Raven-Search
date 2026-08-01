const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(cors());
app.use(express.json());

// Inicializa a API do Gemini com a chave segura
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Rota de comunicação com o Front-end
app.post('/api/buscar-ferramenta', async (req, res) => {
    try {
        const { veiculo, motorizacao, sintoma } = req.body;

        // Instancia o modelo
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Engenharia de Prompt (Contextualizando a IA para atuar como engenheiro da Raven)
        const prompt = `
        Você é um assistente técnico especialista em ferramentas de sincronismo da marca Raven e diagnóstico automotivo.
        O mecânico informou os seguintes dados:
        - Veículo: ${veiculo}
        - Motorização: ${motorizacao}
        - Sintoma/Falha: ${sintoma || 'Não informado'}
        
        Sua tarefa: Informe qual é o código do Kit de Sincronismo da Raven correto para este motor. 
        Seja direto, profissional e técnico. Se houver relação com códigos de falha de fase (ex: P0016), mencione brevemente.
        `;

        // Executa a requisição
        const result = await model.generateContent(prompt);
        const respostaDaIA = result.response.text();

        // Devolve a resposta para o navegador do usuário
        res.json({ sucesso: true, resposta: respostaDaIA });

    } catch (error) {
        console.error("Erro no diagnóstico de rede:", error);
        res.status(500).json({ sucesso: false, erro: "Falha ao consultar a base técnica da Raven." });
    }
});

// Liga o servidor na porta definida
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor de diagnóstico rodando na porta ${PORT}`);
});