const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function makeUserAdmin(email) {
  try {
    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: email }
    });

    if (!user) {
      console.log(`User with email ${email} not found.`);
      console.log('Available users:');
      const users = await prisma.user.findMany({
        select: { email: true, name: true, role: true }
      });
      users.forEach(u => console.log(`- ${u.email} (${u.name}) - Role: ${u.role}`));
      return;
    }

    // Update user role to ADMIN
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: { role: 'ADMIN' }
    });

    console.log(`Successfully made ${updatedUser.email} an admin!`);
    console.log(`User: ${updatedUser.name} (${updatedUser.email})`);
    console.log(`Role: ${updatedUser.role}`);

  } catch (error) {
    console.error('Error making user admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Get email from command line arguments
const email = process.argv[2];

if (!email) {
  console.log('Usage: node scripts/make-admin.js <email>');
  console.log('Example: node scripts/make-admin.js user@example.com');
  process.exit(1);
}

makeUserAdmin(email);
