// scripts/checkBookings.js
// Usage: node scripts/checkBookings.js

// Load environment variables
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("📋 Checking current bookings in database...\n");

    // Get all bookings
    const bookings = await prisma.testDriveBooking.findMany({
      include: {
        user: {
          select: {
            email: true,
            name: true,
            clerkUserId: true,
          },
        },
        car: {
          select: {
            make: true,
            model: true,
            year: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    console.log(`📊 Total bookings found: ${bookings.length}\n`);

    if (bookings.length === 0) {
      console.log("❌ No bookings found in database.");
      console.log(
        "💡 This confirms the issue - bookings are not being created after payment."
      );
    } else {
      console.log("✅ Bookings found:");
      bookings.forEach((booking, index) => {
        console.log(`\n${index + 1}. Booking ID: ${booking.id}`);
        console.log(
          `   User: ${booking.user?.name || "Unknown"} (${booking.user?.email || "No email"})`
        );
        console.log(
          `   Car: ${booking.car?.year} ${booking.car?.make} ${booking.car?.model}`
        );
        console.log(
          `   Date: ${booking.bookingDate.toISOString().split("T")[0]}`
        );
        console.log(`   Status: ${booking.status}`);
        console.log(`   Delivery: ${booking.deliveryStatus}`);
        console.log(
          `   Address: ${booking.deliveryAddress || "Not specified"}`
        );
        console.log(`   Notes: ${booking.notes || "None"}`);
        console.log(`   Created: ${booking.createdAt.toISOString()}`);
      });
    }

    // Also check users
    const userCount = await prisma.user.count();
    console.log(`\n👥 Total users in database: ${userCount}`);

    // Check cars
    const carCount = await prisma.car.count();
    console.log(`🚗 Total cars in database: ${carCount}`);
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
