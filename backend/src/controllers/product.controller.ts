import { AppError } from '../errors/app-error';
import * as productService from '../services/product.service';
import {Request , Response } from 'express';
import {z} from 'zod';

const productSchema = z.object({
    sku: z.string().min(1),
    name: z.string().min(1),
    costPrice: z.number().positive(),
    sellPrice: z.number().positive(),
    minStock: z.number().int().nonnegative().default(0),
    categoryId: z.number().int(),
});

export async function list(req: Request , res: Response){
    const data = await productService.list();
    
    res.status(200).json(data);
}

export async function getById(req: Request , res: Response){
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        throw new AppError('Id inválido!', 400);
    }

    const data = await productService.getById(id);

    res.status(200).json(data);
}

export async function create(req: Request , res: Response){
    const data = productSchema.parse(req.body);
    const product = await productService.create(data);
    
    res.status(201).json(product);
}

export async function update(req: Request , res: Response){
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        throw new AppError('Id inválido!', 400);
    }

    const data = productSchema.parse(req.body);
    const updateProduct = await productService.update(id , data);

    res.status(200).json(updateProduct);
}

export async function remove(req: Request , res: Response){
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        throw new AppError('Id inválido!', 400);
    }

    await productService.remove(id);

    res.status(204).end();
}

