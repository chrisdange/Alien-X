import { getAuth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export async function POST(req, { params }) {
  const { userId } = getAuth(req);
  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }
  const carId = params.id;
  // Find user by clerkUserId
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) {
    return new Response(JSON.stringify({ error: "User not found" }), {
      status: 404,
    });
  }
  // Upsert favorite
  await db.userSavedCar.upsert({
    where: { userId_carId: { userId: user.id, carId } },
    update: {},
    create: { userId: user.id, carId },
  });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
}

export async function DELETE(req, { params }) {
  const { userId } = getAuth(req);
  if (!userId) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    });
  }
  const carId = params.id;
  // Find user by clerkUserId
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) {
    return new Response(JSON.stringify({ error: "User not found" }), {
      status: 404,
    });
  }
  await db.userSavedCar.deleteMany({ where: { userId: user.id, carId } });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
}
