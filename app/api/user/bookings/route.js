import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function GET() {
  try {
    // Get current user from Clerk
    const user = await currentUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });
    if (!dbUser) {
      return new Response(JSON.stringify({ error: "User not found" }), {
        status: 404,
      });
    }

    // Get all bookings for this user
    const bookings = await db.testDriveBooking.findMany({
      where: {
        userId: dbUser.id,
      },
      include: {
        car: {
          select: {
            id: true,
            make: true,
            model: true,
            year: true,
            price: true,
            color: true,
            images: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Group bookings by car and date range
    const groupedBookings = [];
    const processedBookings = new Set();

    for (const booking of bookings) {
      if (processedBookings.has(booking.id)) continue;

      // Find all bookings for the same car around the same time
      const relatedBookings = bookings.filter(
        (b) =>
          b.carId === booking.carId &&
          Math.abs(new Date(b.bookingDate) - new Date(booking.bookingDate)) <=
            7 * 24 * 60 * 60 * 1000 && // Within 7 days
          b.status === booking.status &&
          b.deliveryStatus === booking.deliveryStatus
      );

      // Mark all related bookings as processed
      relatedBookings.forEach((b) => processedBookings.add(b.id));

      // Get date range
      const dates = relatedBookings.map((b) => new Date(b.bookingDate));
      const startDate = new Date(Math.min(...dates));
      const endDate = new Date(Math.max(...dates));

      groupedBookings.push({
        id: booking.id,
        car: booking.car,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: booking.status,
        deliveryStatus: booking.deliveryStatus,
        deliveryAddress: booking.deliveryAddress,
        notes: booking.notes,
        createdAt: booking.createdAt,
        bookingCount: relatedBookings.length,
        totalDays: Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1,
      });
    }

    return new Response(JSON.stringify({ bookings: groupedBookings }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching user bookings:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
