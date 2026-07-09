import {Request , Response , NextFunction} from 'express';
import { Role } from '../generated/prisma/client';
import jwt from 'jsonwebtoken';
import { AppError } from '../errors/app-error';

export function authMiddleware(req: Request , res: Response , next: NextFunction){
    const authHeader = req.headers.authorization;

    if(!authHeader){
        throw new AppError('Token não fornecido' , 401);
    }

    const token = authHeader.split(' ')[1];

    if(!token){
        throw new AppError('Token não fornecido' , 401);
    }

    const payload = jwt.verify(token , process.env.JWT_SECRET!) as {
        userId: number;
        role: Role};

    req.user = {
        userId: payload.userId,
        role: payload.role
    }

    next();
}