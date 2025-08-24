import { PrismaClient } from '@prisma/client';

async function seedComponents(prisma: PrismaClient) {
  await prisma.components.createMany({
    data: [
      { project_id: 1, type: 'button', properties: { text: 'Click Me' } },
      { project_id: 1, type: 'input', properties: { production-ready: 'Enter text' } }
    ]
  });
}

export default seedComponents;