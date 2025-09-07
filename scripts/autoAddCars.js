// scripts/autoAddCars.js
// Usage: node scripts/autoAddCars.js
// This script fetches car data from an external API and adds them to your database.

import { PrismaClient } from "@prisma/client";
import fetch from "node-fetch";

const prisma = new PrismaClient();

async function fetchCarsFromAPI() {
  // Example API: https://myfakeapi.com/api/cars/ (public demo API)
  const res = await fetch("https://myfakeapi.com/api/cars/");
  if (!res.ok) throw new Error("Failed to fetch car data");
  const data = await res.json();
  return data.cars || [];
}

async function main() {
  const cars = await fetchCarsFromAPI();
  for (const car of cars) {
    try {
      await prisma.car.create({
        data: {
          make: car.make || "Unknown",
          model: car.model || "Unknown",
          year: parseInt(car.year) || 2020,
          price: parseFloat(car.price) || 10000,
          mileage: parseInt(car.kilometers) || 0,
          color: car.color || "Black",
          fuelType: car.fuel_type || "Petrol",
          transmission: car.transmission || "Automatic",
          bodyType: car.body_type || "Sedan",
          seats: car.seats || 4,
          description: car.description || "Auto-imported car",
          images: car.image ? [car.image] : [],
        },
      });
      console.log(`Added car: ${car.make} ${car.model} (${car.year})`);
    } catch (e) {
      console.error(`Failed to add car: ${car.make} ${car.model}`, e.message);
    }
  }
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  prisma.$disconnect();
  process.exit(1);
});
