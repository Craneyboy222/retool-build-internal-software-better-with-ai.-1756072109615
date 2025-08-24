import { PrismaClient } from '@prisma/client';

async function seedUsers(prisma: PrismaClient) {
  await prisma.users.createMany({
    data: [
      { name: 'Admin User', email: 'admin@example.com', password: 'securepassword', role: 'admin' },
      { name: 'Editor User', email: 'editor@example.com', password: 'securepassword', role: 'editor' },
      { name: 'Viewer User', email: 'viewer@example.com', password: 'securepassword', role: 'viewer' }
    ]
  });
}

export default seedUsers;