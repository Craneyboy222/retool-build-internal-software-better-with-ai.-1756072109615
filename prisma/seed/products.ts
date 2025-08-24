import { PrismaClient } from '@prisma/client';

async function seedProjects(prisma: PrismaClient) {
  await prisma.projects.createMany({
    data: [
      { name: 'Project Alpha', description: 'First project', owner_id: 1 },
      { name: 'Project Beta', description: 'Second project', owner_id: 2 }
    ]
  });
}

export default seedProjects;