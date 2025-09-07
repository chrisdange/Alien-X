export async function PATCH(req) {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user))) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: not admin or not logged in" }),
        {
          status: 403,
        }
      );
    }
    const { id, status, notes, deliveryStatus } = await req.json();
    if (!id) {
      return new Response(JSON.stringify({ error: "Missing booking id" }), {
        status: 400,
      });
    }
    try {
      // If status is 'CONFIRMED', send email and reduce stock
      if (status === "CONFIRMED") {
        // Update booking status to CONFIRMED
        const updated = await db.testDriveBooking.update({
          where: { id },
          data: { status: "CONFIRMED" },
        });

        // Reduce car stock by 1 when booking is confirmed
        await db.car.update({
          where: { id: updated.carId },
          data: {
            stockQuantity: {
              decrement: 1,
            },
          },
        });
        // Fetch booking and user email
        const booking = await db.testDriveBooking.findUnique({
          where: { id },
          include: { user: true, car: true },
        });
        const email = booking.user?.email;
        if (email) {
          // Send booking confirmation email
          const resend = new (require("resend").Resend)(
            process.env.RESEND_API_KEY
          );
          await resend.emails.send({
            from: "noreply@rentify.com",
            to: email,
            subject: "Your Car Booking is Confirmed!",
            html: `<p>Hello,</p>
              <p>Your booking for <b>${booking.car?.make} ${booking.car?.model}</b> has been <b>confirmed</b>!</p>
              <p>Booking Details:</p>
              <ul>
                <li><b>Car:</b> ${booking.car?.make} ${booking.car?.model}</li>
                <li><b>Date:</b> ${booking.date ? new Date(booking.date).toLocaleString() : "-"}</li>
                <li><b>Delivery Address:</b> ${booking.deliveryAddress || "N/A"}</li>
              </ul>
              <p>We will notify you when your car is ready for pickup or delivery.</p>
              <p>If you did not make this booking, please ignore this email.</p>`,
          });
        }
        return new Response(
          JSON.stringify({
            message: "Booking confirmation email sent to user.",
          }),
          { status: 200 }
        );
      } else {
        // Get the current booking to check previous status
        const currentBooking = await db.testDriveBooking.findUnique({
          where: { id },
        });

        // Allow updating deliveryStatus independently
        const updateData = {};
        if (typeof status !== "undefined") updateData.status = status;
        if (typeof notes !== "undefined") updateData.notes = notes;
        if (typeof deliveryStatus !== "undefined")
          updateData.deliveryStatus = deliveryStatus;

        const updated = await db.testDriveBooking.update({
          where: { id },
          data: updateData,
        });

        // Handle stock changes for status updates
        if (typeof status !== "undefined" && currentBooking) {
          // If changing from CONFIRMED to CANCELLED, restore stock
          if (currentBooking.status === "CONFIRMED" && status === "CANCELLED") {
            await db.car.update({
              where: { id: currentBooking.carId },
              data: {
                stockQuantity: {
                  increment: 1,
                },
              },
            });
          }
          // If changing from CANCELLED to CONFIRMED, reduce stock
          else if (
            currentBooking.status === "CANCELLED" &&
            status === "CONFIRMED"
          ) {
            await db.car.update({
              where: { id: currentBooking.carId },
              data: {
                stockQuantity: {
                  decrement: 1,
                },
              },
            });
          }
        }

        return new Response(JSON.stringify({ booking: updated }), {
          status: 200,
        });
      }
    } catch (err) {
      return new Response(
        JSON.stringify({
          error: "Booking not found or update failed: " + err.message,
        }),
        { status: 404 }
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Server error: " + error.message }),
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(req) {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user))) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: not admin or not logged in" }),
        {
          status: 403,
        }
      );
    }
    const { id } = await req.json();
    if (!id) {
      return new Response(JSON.stringify({ error: "Missing booking id" }), {
        status: 400,
      });
    }
    try {
      await db.testDriveBooking.delete({ where: { id } });
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (err) {
      return new Response(
        JSON.stringify({
          error: "Booking not found or delete failed: " + err.message,
        }),
        { status: 404 }
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Server error: " + error.message }),
      {
        status: 500,
      }
    );
  }
}
import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

async function isAdmin(user) {
  if (!user) return false;

  // In admin mode (presentation mode), any authenticated user can access admin features
  const isAdminMode = process.env.ADMIN_MODE === "true";
  if (isAdminMode) return true;

  // Otherwise, check actual admin role
  const dbUser = await db.user.findUnique({ where: { clerkUserId: user.id } });
  return dbUser && dbUser.role === "ADMIN";
}

export async function GET() {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user)))
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 403,
      });
    const bookings = await db.testDriveBooking.findMany({
      include: { car: true, user: true },
      orderBy: { createdAt: "desc" }, // Changed to prioritize recently created bookings
    });
    return new Response(JSON.stringify({ bookings }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
