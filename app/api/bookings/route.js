export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const carId = searchParams.get("carId");
    const userId = searchParams.get("userId");
    if (!carId || !userId) {
      return new Response(
        JSON.stringify({ error: "Missing carId or userId" }),
        { status: 400 }
      );
    }
    // Check if this user has any booking for this car
    const booking = await db.testDriveBooking.findFirst({
      where: {
        carId,
        userId,
        status: { in: ["PENDING", "CONFIRMED"] },
      },
    });
    return new Response(JSON.stringify({ booked: !!booking }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req) {
  try {
    const user = await currentUser();
    if (!user)
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });
    if (!dbUser)
      return new Response(JSON.stringify({ error: "User not found" }), {
        status: 404,
      });
    const { carId, startDate, endDate, address } = await req.json();
    if (!carId || !startDate || !endDate || !address) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields (carId, startDate, endDate, address)",
        }),
        {
          status: 400,
        }
      );
    }
    // Check for overlapping bookings
    const overlap = await db.testDriveBooking.findFirst({
      where: {
        carId,
        bookingDate: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
        status: { in: ["PENDING", "CONFIRMED"] },
      },
    });
    if (overlap) {
      return new Response(
        JSON.stringify({ error: "Car is already booked for these dates." }),
        { status: 409 }
      );
    }
    // Create booking for each day in range
    const bookings = [];
    let current = new Date(startDate);
    const end = new Date(endDate);
    while (current <= end) {
      bookings.push({
        carId,
        userId: dbUser.id,
        bookingDate: new Date(current),
        startTime: "09:00",
        endTime: "18:00",
        status: "PENDING",
        deliveryAddress: address,
        deliveryStatus: "PENDING",
      });
      current.setDate(current.getDate() + 1);
    }
    const created = await db.testDriveBooking.createMany({ data: bookings });
    return new Response(
      JSON.stringify({ success: true, count: created.count }),
      {
        status: 201,
      }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
