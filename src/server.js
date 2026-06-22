import express from 'express';
import 'dotenv/config';
import { apiKey } from './lib/middlewares/apiKey.js';
import alunosRoutes from './routes/alunoRoute.js';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('🚀 API funcionando');
});

// Rotas
// app.use('/api', alunosRoutes);
app.use('/api/alunos', apiKey, alunosRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
