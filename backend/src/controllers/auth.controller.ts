import {Request , Response} from 'express';
import {z} from 'zod';
import {register , login} from '../services/auth.service';

const registerSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
    });

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
});

export async function registerHandler(req: Request , res: Response){
    const data = registerSchema.parse(req.body);
    const user = await register(data.name , data.email , data.password);

    res.status(201).json(user);
}

export async function loginHandler(req: Request , res: Response){
    const data = loginSchema.parse(req.body);
    const user = await login(data.email , data.password);

    res.status(200).json(user);
}