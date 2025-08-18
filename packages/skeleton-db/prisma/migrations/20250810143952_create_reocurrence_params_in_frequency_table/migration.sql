/*
  Warnings:

  - You are about to drop the column `value` on the `Frequency` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[reoccurrence,reoccurrenceType]` on the table `Frequency` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `reoccurrence` to the `Frequency` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ReoccurrenceType" AS ENUM ('DAY', 'WEEK', 'MONTH');

-- DropIndex
DROP INDEX "Frequency_value_key";

-- AlterTable
ALTER TABLE "Frequency" DROP COLUMN "value",
ADD COLUMN     "discountPercentage" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "reoccurrence" INTEGER NOT NULL,
ADD COLUMN     "reoccurrenceType" "ReoccurrenceType";

-- CreateIndex
CREATE UNIQUE INDEX "Frequency_reoccurrence_reoccurrenceType_key" ON "Frequency"("reoccurrence", "reoccurrenceType");
