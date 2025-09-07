// scripts/checkCarImages.js
// Usage: node scripts/checkCarImages.js

// Load environment variables
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  try {
    const cars = await prisma.car.findMany({
      select: {
        id: true,
        make: true,
        model: true,
        images: true
      },
      take: 5 // Just get first 5 cars
    });

    if (cars.length === 0) {
      console.log("📭 No cars found in database.");
      process.exit(0);
    }

    console.log(`🚗 Found ${cars.length} car(s). Checking image paths:\n`);
    
    cars.forEach((car, index) => {
      console.log(`${index + 1}. ${car.make} ${car.model}`);
      console.log(`   ID: ${car.id}`);
      console.log(`   Images: ${JSON.stringify(car.images)}`);
      
      if (car.images && car.images.length > 0) {
        console.log(`   First image: ${car.images[0]}`);
      } else {
        console.log(`   ❌ No images found`);
      }
      console.log("");
    });

    // Also check recent bookings
    console.log("📋 Checking recent bookings with car data:\n");
    
    const bookings = await prisma.testDriveBooking.findMany({
      include: {
        car: {
          select: {
            make: true,
            model: true,
            images: true
          }
        }
      },
      take: 3,
      orderBy: { createdAt: "desc" }
    });

    if (bookings.length === 0) {
      console.log("📭 No bookings found.");
    } else {
      bookings.forEach((booking, index) => {
        console.log(`${index + 1}. Booking ID: ${booking.id}`);
        if (booking.car) {
          console.log(`   Car: ${booking.car.make} ${booking.car.model}`);
          console.log(`   Images: ${JSON.stringify(booking.car.images)}`);
        } else {
          console.log(`   ❌ No car data found`);
        }
        console.log("");
      });
    }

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
