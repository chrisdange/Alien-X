import { db } from "@/lib/prisma";

export async function GET() {
  try {
    // Get a few cars with their image data
    const cars = await db.car.findMany({
      select: {
        id: true,
        make: true,
        model: true,
        images: true
      },
      take: 5
    });

    // Also get recent bookings with car data
    const bookings = await db.testDriveBooking.findMany({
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

    return new Response(JSON.stringify({ 
      cars,
      bookings,
      debug: {
        totalCars: cars.length,
        totalBookings: bookings.length,
        sampleImagePaths: cars.map(c => c.images?.[0]).filter(Boolean)
      }
    }), { 
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ 
      error: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
