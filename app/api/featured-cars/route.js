import { db } from "@/lib/prisma";

export async function GET() {
  try {
    // Only return cars marked as featured and available
    const cars = await db.car.findMany({
      where: { featured: true, status: "AVAILABLE" },
      orderBy: { createdAt: "desc" },
    });
    return new Response(JSON.stringify({ cars }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
