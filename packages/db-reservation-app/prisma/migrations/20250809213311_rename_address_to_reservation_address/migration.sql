/*
  Warnings:

  - You are about to drop the `Address` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Address" DROP CONSTRAINT "Address_reservationId_fkey";

-- DropTable
DROP TABLE "Address";

-- CreateTable
CREATE TABLE "ReservationAddress" (
    "id" SERIAL NOT NULL,
    "street" VARCHAR(100) NOT NULL,
    "houseNumber" VARCHAR(6) NOT NULL,
    "postCode" VARCHAR(6) NOT NULL,
    "reservationId" INTEGER NOT NULL,

    CONSTRAINT "ReservationAddress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ReservationAddress_reservationId_key" ON "ReservationAddress"("reservationId");

-- AddForeignKey
ALTER TABLE "ReservationAddress" ADD CONSTRAINT "ReservationAddress_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;
