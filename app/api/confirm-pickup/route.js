import { db } from "@/lib/prisma";
import { Resend } from "resend";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const bookingId = searchParams.get("bookingId");
  const token = searchParams.get("token");
  if (!bookingId || !token) {
    return new Response("Invalid confirmation link.", { status: 400 });
  }
  // Find booking and verify token
  const booking = await db.testDriveBooking.findUnique({
    where: { id: bookingId },
  });
  if (!booking || booking.notes !== token) {
    return new Response("Invalid or expired confirmation link.", {
      status: 400,
    });
  }
  // Update booking status
  await db.testDriveBooking.update({
    where: { id: bookingId },
    data: { status: "CONFIRMED", notes: null },
  });
  return new Response("Thank you! Your pickup has been confirmed.", {
    status: 200,
  });
}
