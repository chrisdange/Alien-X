export async function PATCH(req) {
  try {
    const user = await currentUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Not authenticated" }), {
        status: 401,
      });
    }

    // Check if we're in admin mode (presentation mode)
    const isAdminMode = process.env.ADMIN_MODE === "true";

    if (!isAdminMode) {
      // Only check admin role when not in admin mode (regular port 3000)
      const dbUser = await db.user.findUnique({
        where: { clerkUserId: user.id },
      });
      if (!dbUser || dbUser.role !== "ADMIN") {
        return new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 403,
        });
      }
    }
    const { id, role } = await req.json();
    if (!id || !role) {
      return new Response(JSON.stringify({ error: "Missing fields" }), {
        status: 400,
      });
    }
    const updated = await db.user.update({
      where: { id },
      data: { role },
    });
    return new Response(JSON.stringify({ user: updated }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Not authenticated" }), {
        status: 401,
      });
    }

    // Check if we're in admin mode (presentation mode)
    const isAdminMode = process.env.ADMIN_MODE === "true";

    if (!isAdminMode) {
      // Only check admin role when not in admin mode (regular port 3000)
      const dbUser = await db.user.findUnique({
        where: { clerkUserId: user.id },
      });
      if (!dbUser || dbUser.role !== "ADMIN") {
        return new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 403,
        });
      }
    }
    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return new Response(JSON.stringify({ users }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
