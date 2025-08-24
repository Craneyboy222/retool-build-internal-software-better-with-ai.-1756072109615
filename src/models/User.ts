import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = async (name: string, email: string, password: string, role: string) => {
  return await prisma.user.create({
    data: { name, email, password, role },
  });
};