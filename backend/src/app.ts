import 'dotenv/config';
import express , {Request, Response, NextFunction} from 'express';
import authRoutes from './routes/auth.route';
import categoryRoutes from './routes/category.route';
import productRoutes from './routes/product.route';
import { AppError } from './errors/app-error';
import cors from 'cors';
import { ZodError } from 'zod';
import { authMiddleware } from './middlewares/auth.middleware';
import { JsonWebTokenError , TokenExpiredError  } from 'jsonwebtoken';
import { requireRole } from './middlewares/require-role.middleware';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/health', (req , res) => {
    res.json({status: 'ok'});
})

app.get('/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

app.use('/auth' , authRoutes);
app.use('/categories' , categoryRoutes);
app.use('/products' , productRoutes);

app.use((err: Error , req: Request , res: Response , next: NextFunction) => {

    if(err instanceof ZodError){
        return res.status(400).json({
            message: 'Dados inválidos',
            issues: err.issues 
        });
    }

    if(err instanceof JsonWebTokenError || err instanceof TokenExpiredError){
        return res.status(401).json({message: 'Token inválido ou expirado'});
    }

    if(err instanceof AppError){
        return res.status(err.statusCode).json({message: err.message});
    }

    console.error(err);
    res.status(500).json({message: 'Erro interno do servidor'});
})

export default app;