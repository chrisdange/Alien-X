import { getAuth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export async function GET(req) {
  const { userId } = getAuth(req);
  if (!userId) {
    console.log("[saved-cars] Unauthorized");
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }
  // Find user by clerkUserId
  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: {
      savedCars: {
        include: {
          car: true,
        },
        orderBy: { savedAt: "desc" },
      },
    },
  });
  console.log("[saved-cars] clerkUserId:", userId);
  console.log("[saved-cars] user:", user);
  if (!user) {
    return new Response(JSON.stringify({ cars: [] }), { status: 200 });
  }
  const cars = user.savedCars.map((sc) => sc.car);
  console.log("[saved-cars] cars:", cars);
  return new Response(JSON.stringify({ cars }), { status: 200 });
}
