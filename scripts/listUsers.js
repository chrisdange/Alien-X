// scripts/listUsers.js
// Usage: node scripts/listUsers.js

// Load environment variables
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        clerkUserId: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    if (users.length === 0) {
      console.log("📭 No users found in database.");
      console.log(
        "\n💡 Tip: Sign up for an account first, then run this script again."
      );
      process.exit(0);
    }

    console.log(`👥 Found ${users.length} user(s) in database:\n`);

    users.forEach((user, index) => {
      const roleEmoji = user.role === "ADMIN" ? "👑" : "👤";
      console.log(`${index + 1}. ${roleEmoji} ${user.email}`);
      console.log(`   Name: ${user.name || "Not set"}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Clerk ID: ${user.clerkUserId}`);
      console.log(`   Created: ${user.createdAt.toLocaleDateString()}`);
      console.log("");
    });

    const adminCount = users.filter((u) => u.role === "ADMIN").length;
    console.log(
      `📊 Summary: ${adminCount} admin(s), ${users.length - adminCount} regular user(s)`
    );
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
