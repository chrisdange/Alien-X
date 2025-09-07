// scripts/setDefaultStock.js
// Usage: node scripts/setDefaultStock.js

// Load environment variables
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("🔄 Setting default stock quantities for existing cars...\n");

    // Update all cars to have stock quantities (since field was just added)
    const result = await prisma.car.updateMany({
      data: {
        stockQuantity: 5, // Default to 5 cars in stock
      },
    });

    console.log(
      `✅ Updated ${result.count} cars with default stock quantity of 5`
    );

    // Show current stock by brand
    const stockByBrand = await prisma.car.groupBy({
      by: ["make"],
      _sum: {
        stockQuantity: true,
      },
      _count: {
        id: true,
      },
      orderBy: {
        make: "asc",
      },
    });

    console.log("\n📊 Current stock by brand:");
    stockByBrand.forEach((brand) => {
      console.log(
        `   ${brand.make}: ${brand._sum.stockQuantity} cars (${brand._count.id} models)`
      );
    });

    console.log(`\n🎉 Stock setup complete!`);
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
