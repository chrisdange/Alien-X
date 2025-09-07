import { writeFile } from "fs/promises";
import { join } from "path";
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

export async function POST(req) {
  try {
    // Admin check removed - allow any authenticated user to add cars
    const user = await currentUser();
    if (!user) {
      return new Response(
        JSON.stringify({ error: "Please log in to add cars" }),
        {
          status: 401,
        }
      );
    }
    const formData = await req.formData();
    const make = formData.get("make");
    const model = formData.get("model");
    const year = parseInt(formData.get("year"), 10);
    const price = formData.get("price"); // keep as string for Prisma Decimal
    const mileage = parseInt(formData.get("mileage"), 10);
    const color = formData.get("color");
    const fuelType = formData.get("fuelType");
    const transmission = formData.get("transmission");
    const bodyType = formData.get("bodyType");
    const seats = formData.get("seats")
      ? parseInt(formData.get("seats"), 10)
      : null;
    const description = formData.get("description");
    const status = formData.get("status");
    const featured =
      formData.get("featured") === "true" || formData.get("featured") === true;
    let imageUrl = null;
    const image = formData.get("image");
    if (image && typeof image === "object" && image.size > 0) {
      const buffer = Buffer.from(await image.arrayBuffer());
      const fileName = `${Date.now()}_${image.name}`;
      const filePath = join(process.cwd(), "public", "cars", fileName);
      await writeFile(filePath, buffer);
      imageUrl = `/cars/${fileName}`;
    }
    const car = await db.car.create({
      data: {
        make,
        model,
        year,
        price,
        mileage,
        color,
        fuelType,
        transmission,
        bodyType,
        seats,
        description,
        status,
        featured,
        images: imageUrl ? [imageUrl] : [],
      },
    });
    return new Response(JSON.stringify({ car }), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
