const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function seedBookings() {
  try {
    console.log("🌱 Seeding sample bookings for analytics...");

    // Get existing users and cars
    const users = await prisma.user.findMany();
    const cars = await prisma.car.findMany();

    if (users.length === 0 || cars.length === 0) {
      console.log(
        "❌ No users or cars found. Please add some users and cars first."
      );
      return;
    }

    // Create sample bookings for the last 12 months with realistic patterns
    const bookings = [];
    const now = new Date();

    for (let monthsBack = 0; monthsBack < 12; monthsBack++) {
      const bookingDate = new Date(
        now.getFullYear(),
        now.getMonth() - monthsBack,
        15
      );

      // Create seasonal patterns - more bookings in recent months and summer
      let baseBookings = 3;
      if (monthsBack < 3)
        baseBookings = 8; // Recent months have more bookings
      else if (monthsBack < 6)
        baseBookings = 6; // Medium activity
      else if (bookingDate.getMonth() >= 5 && bookingDate.getMonth() <= 8)
        baseBookings = 7; // Summer boost

      const bookingsThisMonth = Math.floor(Math.random() * 3) + baseBookings;

      for (let i = 0; i < bookingsThisMonth; i++) {
        const randomUser = users[Math.floor(Math.random() * users.length)];
        const randomCar = cars[Math.floor(Math.random() * cars.length)];

        // Vary the date within the month
        const dayOffset = Math.floor(Math.random() * 28);
        const finalDate = new Date(bookingDate);
        finalDate.setDate(dayOffset + 1);

        bookings.push({
          carId: randomCar.id,
          userId: randomUser.id,
          bookingDate: finalDate,
          startTime: "09:00",
          endTime: "18:00",
          status: Math.random() > 0.15 ? "CONFIRMED" : "PENDING", // 85% confirmed
          deliveryAddress: `${Math.floor(Math.random() * 999) + 1} Sample Street, City`,
          deliveryStatus: "PENDING",
          deliveryPreference: Math.random() > 0.4 ? "PICKUP" : "DELIVERY", // 60% pickup
        });
      }
    }

    // Insert the bookings
    const result = await prisma.testDriveBooking.createMany({
      data: bookings,
      skipDuplicates: true,
    });

    console.log(`✅ Successfully created ${result.count} sample bookings!`);
    console.log("📊 Analytics chart should now display data.");
  } catch (error) {
    console.error("❌ Error seeding bookings:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedBookings();
