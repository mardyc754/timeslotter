/*
  Warnings:

  - You are about to drop the column `stripeProductId` on the `StripeServiceExtraRequirementPayment` table. All the data in the column will be lost.
  - You are about to drop the column `stripeProductId` on the `StripeServicePayment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "StripeServiceExtraRequirementPayment" DROP COLUMN "stripeProductId",
ADD COLUMN     "productId" VARCHAR(100);

-- AlterTable
ALTER TABLE "StripeServicePayment" DROP COLUMN "stripeProductId",
ADD COLUMN     "productId" VARCHAR(100);
