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
    if (!(await isAdmin(user))) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 403,
      });
    }
    const payments = await db.payment.findMany({
      include: { user: true, car: true },
      orderBy: { createdAt: "desc" },
    });
    return new Response(JSON.stringify({ payments }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
