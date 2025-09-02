/*
  Warnings:

  - A unique constraint covering the columns `[stripeProductId]` on the table `VisitExtraRequirement` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[stripePriceId]` on the table `VisitExtraRequirement` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "VisitExtraRequirement" ADD COLUMN     "stripePriceId" VARCHAR(100),
ADD COLUMN     "stripeProductId" VARCHAR(100);

-- CreateIndex
CREATE UNIQUE INDEX "VisitExtraRequirement_stripeProductId_key" ON "VisitExtraRequirement"("stripeProductId");

-- CreateIndex
CREATE UNIQUE INDEX "VisitExtraRequirement_stripePriceId_key" ON "VisitExtraRequirement"("stripePriceId");
