/*
  Warnings:

  - You are about to drop the column `lat` on the `Car` table. All the data in the column will be lost.
  - You are about to drop the column `lng` on the `Car` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `Car` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Car_location_idx";

-- AlterTable
ALTER TABLE "Car" DROP COLUMN "lat",
DROP COLUMN "lng",
DROP COLUMN "location";
