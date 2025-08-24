import prisma from '../lib/database';

export const getAllProjects = async () => {
  return await prisma.project.findMany();
};

export const getProjectById = async (id: number) => {
  return await prisma.project.findUnique({
    where: { id },
  });
};

export const createProject = async (name: string, description: string, owner_id: number) => {
  return await prisma.project.create({
    data: { name, description, owner_id },
  });
};