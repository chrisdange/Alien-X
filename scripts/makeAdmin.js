// scripts/makeAdmin.js
// Usage: node scripts/makeAdmin.js <email>

// Load environment variables
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const [, , email] = process.argv;
  if (!email) {
    console.error("Usage: node makeAdmin.js <email>");
    console.error("Example: node makeAdmin.js user@example.com");
    process.exit(1);
  }

  try {
    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      console.error(`❌ User with email ${email} not found in database.`);
      console.log("\n📝 Available users:");
      const allUsers = await prisma.user.findMany({
        select: { email: true, name: true, role: true },
      });
      allUsers.forEach((u) => {
        console.log(
          `   - ${u.email} (${u.name || "No name"}) - Role: ${u.role}`
        );
      });
      process.exit(1);
    }

    if (user.role === "ADMIN") {
      console.log(`✅ User ${email} is already an admin!`);
      process.exit(0);
    }

    // Update user role to ADMIN
    const updatedUser = await prisma.user.update({
      where: { email: email.toLowerCase() },
      data: { role: "ADMIN" },
    });

    console.log(`🎉 Success! User ${updatedUser.email} is now an ADMIN`);
    console.log(`   Name: ${updatedUser.name || "Not set"}`);
    console.log(`   Role: ${updatedUser.role}`);
    console.log(`   Created: ${updatedUser.createdAt}`);
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error("❌ Unexpected error:", e);
  prisma.$disconnect();
  process.exit(1);
});
