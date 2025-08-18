/*
  Warnings:

  - You are about to drop the column `gapBetweenVisits` on the `BookingRules` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "BookingRules" DROP COLUMN "gapBetweenVisits",
ADD COLUMN     "minGapBetweenVisits" INTEGER NOT NULL DEFAULT 0;
