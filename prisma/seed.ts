import { PrismaClient, Role, UserStatus } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import * as bcrypt from 'bcrypt';

const adapter = new PrismaMariaDb({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'PlaniSalle',
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@planisalle.com' },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('Admin123@', 10);

    await prisma.user.create({
      data: {
        name: 'Super Admin',
        email: 'admin@planisalle.com',
        password: hashedPassword,
        role: Role.SUPER_ADMIN,
        status: UserStatus.ACTIVE,
      },
    });
    console.log('✅ Super Admin créé');
  } else {
    console.log('ℹ️ Super Admin existe déjà');
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });