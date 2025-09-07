/*
  Warnings:

  - You are about to drop the column `stripePaymentIntentId` on the `Payment` table. All the data in the column will be lost.
  - You are about to drop the column `stripeSessionId` on the `Payment` table. All the data in the column will be lost.


*/
-- CreateEnum
CREATE TYPE "DeliveryStatus" AS ENUM ('PENDING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED');

-- DropIndex
DROP INDEX "Payment_stripePaymentIntentId_key";

-- DropIndex
DROP INDEX "Payment_stripeSessionId_idx";

-- DropIndex
DROP INDEX "Payment_stripeSessionId_key";

-- AlterTable
ALTER TABLE "DealershipInfo" ALTER COLUMN "name" SET DEFAULT 'Rentify Motors',
ALTER COLUMN "email" SET DEFAULT 'contact@rentify.com';

-- AlterTable
ALTER TABLE "Payment" DROP COLUMN "stripePaymentIntentId",
DROP COLUMN "stripeSessionId";

-- AlterTable
ALTER TABLE "TestDriveBooking" ADD COLUMN "deliveryAddress" TEXT;
ALTER TABLE "TestDriveBooking" ADD COLUMN "deliveryStatus" "DeliveryStatus" NOT NULL DEFAULT 'PENDING';



-- CreateIndex
CREATE INDEX "TestDriveBooking_deliveryStatus_idx" ON "TestDriveBooking"("deliveryStatus");
