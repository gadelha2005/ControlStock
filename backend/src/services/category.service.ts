import { AppError } from "../errors/app-error";
import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";

export async function list() {
  const categories = await prisma.category.findMany();

  return categories;
}

export async function getById(id: number) {
  const existingCategory = await prisma.category.findUnique({ where: { id } });

  if (!existingCategory) {
    throw new AppError('Categoria não encontrada!', 404);
  }

  return existingCategory;
}

export async function create(name: string) {
  try {
    const category = await prisma.category.create({
      data: { name },
      select: { id: true, name: true },
    });
    return category;
  }
  catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new AppError('Categoria já existe', 409);
    }
    throw error;
  }
}

export async function update(id: number, name: string) {
  await getById(id);

  try {
    const updatedCategory = await prisma.category.update({
      where: { id },
      data: { name },
    });

    return updatedCategory;
  }
  catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new AppError('Categoria já existe', 409);
    }
    throw error;
  }
}

export async function remove(id: number) {
  await getById(id);

  try {
    await prisma.category.delete({ where: { id } });
  }
  catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
      throw new AppError('Não é possível remover: existem produtos vinculados a esta categoria', 409);
    }
    throw error;
  }
}
