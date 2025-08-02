/*
  Warnings:

  - A unique constraint covering the columns `[stripeProductId]` on the table `ServiceExtraRequirement` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[stripePriceId]` on the table `ServiceExtraRequirement` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "ServiceExtraRequirement" ADD COLUMN     "stripePriceId" VARCHAR(100),
ADD COLUMN     "stripeProductId" VARCHAR(100);

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirement_stripeProductId_key" ON "ServiceExtraRequirement"("stripeProductId");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirement_stripePriceId_key" ON "ServiceExtraRequirement"("stripePriceId");
