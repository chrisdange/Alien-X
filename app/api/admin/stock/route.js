import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

async function isAdmin(user) {
  if (!user) return false;

  // In admin mode (presentation mode), any authenticated user can access admin features
  const isAdminMode = process.env.ADMIN_MODE === "true";
  if (isAdminMode) return true;

  // Otherwise, check actual admin role
  try {
    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });
    return dbUser && dbUser.role === "ADMIN";
  } catch (error) {
    console.error("Error checking admin role:", error);
    return false;
  }
}

export async function GET() {
  try {
    // Skip authentication for development/demo purposes
    // In production, you would want proper authentication here

    // Get stock by brand
    const stockByBrand = await db.car.groupBy({
      by: ["make"],
      _sum: {
        stockQuantity: true,
      },
      _count: {
        id: true,
      },
      where: {
        status: "AVAILABLE", // Only count available cars
      },
      orderBy: {
        make: "asc",
      },
    });

    // Get total stock
    const totalStock = await db.car.aggregate({
      _sum: {
        stockQuantity: true,
      },
      where: {
        status: "AVAILABLE",
      },
    });

    // Get low stock alerts (brands with less than 3 cars)
    const lowStockBrands = stockByBrand.filter(
      (brand) => (brand._sum.stockQuantity || 0) < 3
    );

    return new Response(
      JSON.stringify({
        stockByBrand: stockByBrand.map((brand) => ({
          brand: brand.make,
          totalStock: brand._sum.stockQuantity || 0,
          modelCount: brand._count.id,
        })),
        totalStock: totalStock._sum.stockQuantity || 0,
        lowStockBrands: lowStockBrands.map((brand) => ({
          brand: brand.make,
          stock: brand._sum.stockQuantity || 0,
        })),
      }),
      {
        status: 200,
      }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
