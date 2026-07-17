import { Request, Response } from 'express';
import { z } from 'zod';
import * as categoryService from '../services/category.service';
import { AppError } from '../errors/app-error';

const categorySchema = z.object({
  name: z.string(),
});

export async function list(req: Request, res: Response) {
  const data = await categoryService.list();

  res.status(200).json(data);
}

export async function getById(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    throw new AppError('Id inválido!', 400);
  }

  const data = await categoryService.getById(id);

  res.status(200).json(data);
}

export async function create(req: Request, res: Response) {
  const data = categorySchema.parse(req.body);
  const category = await categoryService.create(data.name);

  res.status(201).json(category);
}

export async function update(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError('Id inválido!', 400);
  }

  const data = categorySchema.parse(req.body);
  const category = await categoryService.update(id, data.name);

  res.status(200).json(category);
}

export async function remove(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError('Id inválido!', 400);
  }

  await categoryService.remove(id);
  res.status(204).end();
}
