const express = require('express');
const app = express();
app.use(express.json());

let chatLogs = [];

app.post('/send', (req, res) => {
    const { user, msg, job } = req.body;
    if (!user || !msg || !job) return res.status(400).send("Erro");

    chatLogs.push({ user, msg, job, time: Date.now() });
    if (chatLogs.length > 100) chatLogs.shift();
    
    res.status(200).json({ status: "Enviado" });
});

app.get('/get/:jobId', (req, res) => {
    const serverMessages = chatLogs.filter(log => log.job === req.params.jobId);
    res.json(serverMessages);
});

// O Render define a porta automaticamente, por isso usamos process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Torre de Rádio rodando na porta ${PORT}`);
});
