require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

const MERCURYO_SECRET_KEY = process.env.MERCURYO_SECRET_KEY;

if (!MERCURYO_SECRET_KEY || MERCURYO_SECRET_KEY === 'COLE_AQUI_SUA_SECRET_KEY_DE_TESTE_DA_MERCURYO') {
    console.error("ERRO: A chave secreta da Mercuryo (MERCURYO_SECRET_KEY) não foi configurada no arquivo .env");
    process.exit(1);
}

app.post('/gerar-assinatura-mercuryo', (req, res) => {
    try {
        const body = req.body;
        const signature = crypto
            .createHmac('sha512', MERCURYO_SECRET_KEY)
            .update(JSON.stringify(body))
            .digest('hex');
        
        console.log("Assinatura gerada com sucesso para a transação.");
        res.json({ signature: signature });
    } catch (error) {
        console.error("Erro ao gerar a assinatura:", error);
        res.status(500).json({ error: "Falha ao processar a requisição." });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Servidor back-end rodando em http://localhost:${PORT}`);
});