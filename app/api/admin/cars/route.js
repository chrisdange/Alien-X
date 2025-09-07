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

export async function GET(req) {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user))) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 403,
      });
    }
    const url = req?.url || "";
    const idMatch = url.match(/[?&]id=([^&]+)/);
    if (idMatch) {
      // Fetch single car by id
      const car = await db.car.findUnique({ where: { id: idMatch[1] } });

      // Get booking count for this car
      const bookingsCount = await db.testDriveBooking.count({
        where: {
          carId: idMatch[1],
          status: { in: ["PENDING", "CONFIRMED"] },
        },
      });

      const carWithBookings = {
        ...car,
        bookingsCount,
      };

      return new Response(JSON.stringify({ car: carWithBookings }), {
        status: 200,
      });
    }

    // Fetch all cars
    const cars = await db.car.findMany({ orderBy: { createdAt: "desc" } });

    // Get booking counts for all cars
    const carIds = cars.map((car) => car.id);
    const bookingCounts = await db.testDriveBooking.groupBy({
      by: ["carId"],
      where: {
        carId: { in: carIds },
        status: { in: ["PENDING", "CONFIRMED"] },
      },
      _count: {
        id: true,
      },
    });

    // Create a map of car ID to booking count
    const bookingCountMap = {};
    bookingCounts.forEach((item) => {
      bookingCountMap[item.carId] = item._count.id;
    });

    // Add booking counts to cars
    const carsWithBookings = cars.map((car) => ({
      ...car,
      bookingsCount: bookingCountMap[car.id] || 0,
    }));

    return new Response(JSON.stringify({ cars: carsWithBookings }), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function PATCH(req) {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user))) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 403,
      });
    }
    let data;
    let isForm = false;
    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      isForm = true;
      data = Object.fromEntries(formData.entries());
      if (
        formData.get("image") &&
        typeof formData.get("image") === "object" &&
        formData.get("image").size > 0
      ) {
        const { writeFile } = await import("fs/promises");
        const { join } = await import("path");
        const image = formData.get("image");
        const buffer = Buffer.from(await image.arrayBuffer());
        const fileName = `${Date.now()}_${image.name}`;
        const filePath = join(process.cwd(), "public", "cars", fileName);
        await writeFile(filePath, buffer);
        data.images = [`/cars/${fileName}`];
      }
    } else {
      data = await req.json();
    }
    const { id, ...updateFieldsRaw } = data;
    // Only allow fields that exist in the Car model
    const allowedFields = [
      "make",
      "model",
      "year",
      "price",
      "mileage",
      "color",
      "fuelType",
      "transmission",
      "bodyType",
      "seats",
      "description",
      "status",
      "featured",
      "images",
    ];
    const updateFields = {};
    for (const key of allowedFields) {
      if (updateFieldsRaw[key] !== undefined)
        updateFields[key] = updateFieldsRaw[key];
    }
    // Convert numeric fields
    if (updateFields.year) updateFields.year = parseInt(updateFields.year, 10);
    if (updateFields.price) updateFields.price = updateFields.price.toString();
    if (updateFields.mileage)
      updateFields.mileage = parseInt(updateFields.mileage, 10);
    if (updateFields.seats)
      updateFields.seats = parseInt(updateFields.seats, 10);
    if (updateFields.featured !== undefined)
      updateFields.featured =
        updateFields.featured === "true" || updateFields.featured === true;
    // Ensure images is always an array if present
    if (updateFields.images !== undefined) {
      if (typeof updateFields.images === "string") {
        updateFields.images = [updateFields.images];
      } else if (Array.isArray(updateFields.images)) {
        // already an array, do nothing
      } else {
        updateFields.images = [];
      }
    }
    const updated = await db.car.update({
      where: { id },
      data: updateFields,
    });
    return new Response(JSON.stringify({ car: updated }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function DELETE(req) {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user))) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 403,
      });
    }
    const { id } = await req.json();
    await db.car.delete({ where: { id } });
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function POST(req) {
  try {
    const user = await currentUser();
    if (!(await isAdmin(user))) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 403,
      });
    }
    const { make, model, status, featured } = await req.json();
    const car = await db.car.create({
      data: { make, model, status, featured },
    });
    return new Response(JSON.stringify({ car }), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
