const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function clearBookings() {
  try {
    console.log('🗑️  Clearing all bookings...');

    const result = await prisma.testDriveBooking.deleteMany({});

    console.log(`✅ Successfully deleted ${result.count} bookings!`);
    console.log('📊 Analytics chart will now show "No analytics data".');

  } catch (error) {
    console.error('❌ Error clearing bookings:', error);
  } finally {
    await prisma.$disconnect();
  }
}

clearBookings();
