const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function createTestBooking() {
  try {
    // Get the first available car
    const car = await prisma.car.findFirst({
      where: { status: 'AVAILABLE' }
    });

    if (!car) {
      console.log('❌ No available cars found');
      return;
    }

    // Get the first user
    const user = await prisma.user.findFirst();

    if (!user) {
      console.log('❌ No users found');
      return;
    }

    // Create a new booking for today
    const booking = await prisma.testDriveBooking.create({
      data: {
        carId: car.id,
        userId: user.id,
        bookingDate: new Date(),
        startTime: '10:00',
        endTime: '16:00',
        status: 'PENDING',
        deliveryPreference: 'PICKUP',
        deliveryStatus: 'PENDING',
        notes: 'Test booking created to demonstrate recently booked feature'
      }
    });

    console.log('✅ Test booking created successfully!');
    console.log(`📋 Booking ID: ${booking.id}`);
    console.log(`🚗 Car: ${car.make} ${car.model}`);
    console.log(`👤 User: ${user.name || user.email}`);
    console.log(`📅 Booking Date: ${booking.bookingDate.toDateString()}`);
    console.log('🔄 Check the admin bookings page to see it appear first with a "Recently Booked" badge!');

  } catch (error) {
    console.error('❌ Error creating test booking:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createTestBooking();
