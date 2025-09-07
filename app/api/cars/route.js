import { db } from "@/lib/prisma";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const location = searchParams.get("location")?.toLowerCase() || null;
    const type = searchParams.get("type") || null;
    // Only return cars that are available
    let where = { status: "AVAILABLE" };
    if (location) {
      where.location = { contains: location, mode: "insensitive" };
    }
    if (type && type !== "all") {
      where.bodyType = type;
    }
    const cars = await db.car.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    // Get booking counts for all cars
    const carIds = cars.map((car) => car.id);
    const bookingCounts = await db.testDriveBooking.groupBy({
      by: ["carId"],
      where: {
        carId: { in: carIds },
        status: { in: ["PENDING", "CONFIRMED"] },
      },
      _count: {
        id: true,
      },
    });

    // Create a map of car ID to booking count
    const bookingCountMap = {};
    bookingCounts.forEach((item) => {
      bookingCountMap[item.carId] = item._count.id;
    });

    // Add booking counts to cars
    const carsWithBookings = cars.map((car) => ({
      ...car,
      bookingsCount: bookingCountMap[car.id] || 0,
    }));

    // Get unique filter values
    const makes = [...new Set(cars.map((c) => c.make))];
    const models = [...new Set(cars.map((c) => c.model))];
    const years = [...new Set(cars.map((c) => c.year))].sort((a, b) => b - a);
    const bodyTypes = [...new Set(cars.map((c) => c.bodyType))];
    const fuelTypes = [...new Set(cars.map((c) => c.fuelType))];
    const transmissions = [...new Set(cars.map((c) => c.transmission))];
    const prices = cars.map((c) => Number(c.price));
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    return new Response(
      JSON.stringify({
        cars: carsWithBookings,
        filters: {
          makes,
          models,
          years,
          bodyTypes,
          fuelTypes,
          transmissions,
          minPrice,
          maxPrice,
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
