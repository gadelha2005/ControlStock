import {Request , Response , NextFunction } from 'express';
import {Role} from '../generated/prisma/client';
import { AppError } from '../errors/app-error';

export function requireRole(...allowedRoles: Role[]){
    return(req: Request , res: Response , next: NextFunction) =>{
        if(!req.user){
            throw new AppError('Usuário desconhecido' , 401);
        }

        if(!allowedRoles.includes(req.user.role)){
            throw new AppError('Acesso negado' , 403);
        }

        next();
    }
}