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

    // Bookings per month for the last 12 months
    const now = new Date();
    const months = Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      return {
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        label: d.toLocaleString("default", { month: "short", year: "2-digit" }),
      };
    }).reverse();

    const bookings = await db.testDriveBooking.findMany({
      where: {
        bookingDate: {
          gte: new Date(now.getFullYear(), now.getMonth() - 11, 1),
        },
      },
      select: {
        bookingDate: true,
      },
    });

    const bookingsPerMonth = months.map(({ year, month, label }) => {
      const count = bookings.filter((b) => {
        const d = new Date(b.bookingDate);
        return d.getFullYear() === year && d.getMonth() + 1 === month;
      }).length;
      return { label, count };
    });

    return new Response(JSON.stringify({ bookingsPerMonth }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
