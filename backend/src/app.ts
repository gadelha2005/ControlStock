import 'dotenv/config';
import express , {Request, Response, NextFunction} from 'express';
import authRoutes from './routes/auth.route';
import { AppError } from './errors/app-error';
import cors from 'cors';
import { ZodError } from 'zod';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/health', (req , res) => {
    res.json({status: 'ok'});
})

app.use('/auth' , authRoutes);

app.use((err: Error , req: Request , res: Response , next: NextFunction) => {

    if(err instanceof ZodError){
        return res.status(401).json({
            message: 'Dados inválidos',
            issues: err.issues 
        });
    }

    if(err instanceof AppError){
        return res.status(err.statusCode).json({message: err.message});
    }

    console.error(err);
    res.status(500).json({message: 'Erro interno do servidor'});
})

export default app;