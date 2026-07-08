import 'dotenv/config';
import express , {Request, Response, NextFunction} from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/health', (req , res) => {
    res.json({status: 'ok'});
})

app.use((err: Error , req: Request , res: Response, next: NextFunction) => {
    console.error(err);
    res.status(500).json({message: 'Erro interno do servidor'});
})

export default app;