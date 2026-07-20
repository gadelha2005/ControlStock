import { AppError } from "../errors/app-error";
import { prisma } from "../lib/prisma";
import { Prisma } from "../generated/prisma/client";

export async function list(){
    const products = await prisma.product.findMany();
    return products;
}

export async function getById(id: number){
    const existingProduct = await prisma.product.findUnique({where: {id}});

    if(!existingProduct){
        throw new AppError('Produto não encontrado', 404);
    }

    return existingProduct;
}

export async function create(data: {
    sku: string;
    name: string;
    costPrice: number;
    sellPrice: number;
    minStock: number;
    categoryId: number;
}){
    const category = await prisma.category.findUnique({where: {id: data.categoryId}});

    if(!category){
        throw new AppError('Categoria informada não existe' , 400);
    }

    try{
        const product = await prisma.product.create({data});
        return product;
    }
    catch(error){
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'){
            throw new AppError('SKU já cadastrado' , 409);
        }
        throw error;
    }
}

export async function update(id: number , data: {
    sku: string;
    name: string;
    costPrice: number;
    sellPrice: number;
    minStock: number;
    categoryId: number;
}){
    await getById(id);

    const category = await prisma.category.findUnique({where: {id: data.categoryId}});

    if(!category){
        throw new AppError('Categoria informado não existe' , 400);
    }

    try{
        const updateProduct = await prisma.product.update({
            where: { id },
            data,
        });

        return updateProduct;
    }
    catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new AppError('Produto já existe', 409);
        }

        throw error;
  }
}

export async function remove(id: number) {
  await getById(id);

  try {
    await prisma.product.delete({ where: { id } });
  }
  catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
      throw new AppError('Não é possível remover: existem movimentações vinculadas a este produto', 409);
    }
    throw error;
  }
}
