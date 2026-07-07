import express from 'express';
import 'dotenv/config';

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT);

app.listen(PORT , () => {
    console.log(`Servidor rodando na porta ${PORT}`);
})