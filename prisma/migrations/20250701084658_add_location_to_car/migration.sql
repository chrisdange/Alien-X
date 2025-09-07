-- AlterTable
ALTER TABLE "Car" ADD COLUMN     "lat" DOUBLE PRECISION,
ADD COLUMN     "lng" DOUBLE PRECISION,
ADD COLUMN     "location" TEXT;

-- CreateIndex
CREATE INDEX "Car_location_idx" ON "Car"("location");
