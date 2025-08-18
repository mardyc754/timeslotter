/*
  Warnings:

  - A unique constraint covering the columns `[reservationId]` on the table `Address` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `reservationId` to the `Address` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Reservation" DROP CONSTRAINT "Reservation_addressId_fkey";

-- DropIndex
DROP INDEX "Reservation_addressId_key";

-- AlterTable
ALTER TABLE "Address" ADD COLUMN     "reservationId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Reservation" ALTER COLUMN "addressId" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Address_reservationId_key" ON "Address"("reservationId");

-- AddForeignKey
ALTER TABLE "Address" ADD CONSTRAINT "Address_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;
