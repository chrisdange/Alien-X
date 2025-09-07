import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2022-11-15",
});

export async function POST(req) {
  try {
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

    const { sessionId } = await req.json();
    if (!sessionId) {
      return new Response(JSON.stringify({ error: "Missing session ID" }), {
        status: 400,
      });
    }

    // Retrieve the Stripe session to get the metadata
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return new Response(JSON.stringify({ error: "Payment not completed" }), {
        status: 400,
      });
    }

    const {
      carId,
      startDate,
      endDate,
      address,
      fullName,
      phone,
      email,
      state,
      city,
      idNumber,
      deliveryPreference,
    } = session.metadata;

    if (
      !carId ||
      !startDate ||
      !endDate ||
      (deliveryPreference === "DELIVERY" && !address)
    ) {
      return new Response(
        JSON.stringify({
          error: "Missing required booking data in session metadata",
        }),
        { status: 400 }
      );
    }

    // Check if booking already exists for this session (prevent duplicates)
    const existingBooking = await db.testDriveBooking.findFirst({
      where: {
        carId,
        userId: dbUser.id,
        bookingDate: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
        status: { in: ["PENDING", "CONFIRMED"] },
      },
    });

    if (existingBooking) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "Booking already exists",
          bookingId: existingBooking.id,
        }),
        { status: 200 }
      );
    }

    // Check for overlapping bookings from other users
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
        deliveryPreference: deliveryPreference || "PICKUP",
        deliveryAddress: deliveryPreference === "DELIVERY" ? address : null,
        deliveryStatus: "PENDING",
        notes: `Payment Session: ${sessionId}`, // Store session ID for reference
      });
      current.setDate(current.getDate() + 1);
    }

    const created = await db.testDriveBooking.createMany({ data: bookings });

    return new Response(
      JSON.stringify({
        success: true,
        count: created.count,
        message: "Booking created successfully",
      }),
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating booking from payment:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
