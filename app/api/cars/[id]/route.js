import { db } from "@/lib/prisma";

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    if (!id) {
      return new Response(JSON.stringify({ error: "Missing car id" }), {
        status: 400,
      });
    }
    // Only return car if available
    const car = await db.car.findUnique({
      where: { id },
    });
    if (!car || car.status !== "AVAILABLE") {
      return new Response(JSON.stringify({ error: "Car not found" }), {
        status: 404,
      });
    }

    // Get the booking count for this car
    const bookingsCount = await db.testDriveBooking.count({
      where: {
        carId: id,
        status: { in: ["PENDING", "CONFIRMED"] }, // Only count active bookings
      },
    });

    // Add booking count to car data
    const carWithBookings = {
      ...car,
      bookingsCount,
    };

    return new Response(JSON.stringify({ car: carWithBookings }), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
