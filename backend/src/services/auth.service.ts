import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";
import { AppError } from "../errors/app-error";

export async function register(name: string, email: string, password: string) {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  
  if (existingUser) {
    throw new AppError('E-mail já cadastrado', 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, password: passwordHash, role: 'OPERATOR' },
    select: { id: true, name: true, email: true, role: true },
  });

  return user;
}

export async function login(email: string , password: string){
    const existingUser = await prisma.user.findUnique({where: {email}});

    if(!existingUser){
        throw new AppError("Credenciais inválidas!" , 401);
    }

    const comparePassword = await bcrypt.compare(password , existingUser.password);

    if(!comparePassword){
        throw new AppError('Credenciais inválidas!' , 401);
    }

    const token = jwt.sign({userId: existingUser.id , role: existingUser.role} , 
        process.env.JWT_SECRET!, {expiresIn: '15m'});

    const payload = jwt.verify(token, process.env.JWT_SECRET!);

    return {
        token,
        user: {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role,
        },
    };
}
