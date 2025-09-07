// scripts/testStockReduction.js
// Usage: node scripts/testStockReduction.js

// Load environment variables
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("🧪 Testing stock reduction functionality...\n");

    // Get a car with stock
    const carWithStock = await prisma.car.findFirst({
      where: {
        stockQuantity: {
          gt: 0
        }
      }
    });

    if (!carWithStock) {
      console.log("❌ No cars with stock found. Run setDefaultStock.js first.");
      return;
    }

    console.log(`📋 Found car: ${carWithStock.make} ${carWithStock.model}`);
    console.log(`   Current stock: ${carWithStock.stockQuantity}`);

    // Get a pending booking for this car
    const pendingBooking = await prisma.testDriveBooking.findFirst({
      where: {
        carId: carWithStock.id,
        status: "PENDING"
      }
    });

    if (!pendingBooking) {
      console.log("❌ No pending bookings found for this car.");
      console.log("💡 Create a booking first through the user interface.");
      return;
    }

    console.log(`\n📅 Found pending booking: ${pendingBooking.id}`);
    console.log(`   Status: ${pendingBooking.status}`);

    // Simulate confirming the booking (this should reduce stock)
    console.log("\n🔄 Confirming booking (this should reduce stock by 1)...");
    
    const updatedBooking = await prisma.testDriveBooking.update({
      where: { id: pendingBooking.id },
      data: { status: "CONFIRMED" }
    });

    // Reduce stock manually (simulating the API logic)
    const updatedCar = await prisma.car.update({
      where: { id: carWithStock.id },
      data: {
        stockQuantity: {
          decrement: 1
        }
      }
    });

    console.log("✅ Booking confirmed!");
    console.log(`   Booking status: ${updatedBooking.status}`);
    console.log(`   Car stock reduced: ${carWithStock.stockQuantity} → ${updatedCar.stockQuantity}`);

    // Show current stock by brand
    console.log("\n📊 Current stock by brand:");
    const stockByBrand = await prisma.car.groupBy({
      by: ['make'],
      _sum: {
        stockQuantity: true
      },
      where: {
        status: 'AVAILABLE'
      },
      orderBy: {
        make: 'asc'
      }
    });

    stockByBrand.forEach(brand => {
      console.log(`   ${brand.make}: ${brand._sum.stockQuantity} cars`);
    });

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
