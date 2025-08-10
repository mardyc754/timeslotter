/*
  Warnings:

  - Added the required column `city` to the `ReservationAddress` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ReservationAddress" ADD COLUMN     "city" VARCHAR(50) NOT NULL;

