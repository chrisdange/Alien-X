// scripts/changeUserRole.js
// Usage: node scripts/changeUserRole.js <userId> <role>

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const [, , userId, role] = process.argv;
  if (!userId || !role) {
    console.error("Usage: node changeUserRole.js <userId> <role>");
    process.exit(1);
  }
  const user = await prisma.user.update({
    where: { id: userId },
    data: { role },
  });
  console.log(`User ${user.email} role changed to ${user.role}`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  prisma.$disconnect();
  process.exit(1);
});
