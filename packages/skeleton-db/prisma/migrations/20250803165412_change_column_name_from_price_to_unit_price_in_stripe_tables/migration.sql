/*
  Warnings:

  - You are about to drop the column `price` on the `StripeServiceExtraRequirementPayment` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `StripeServicePayment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "StripeServiceExtraRequirementPayment" DROP COLUMN "price",
ADD COLUMN     "unitPrice" MONEY;

-- AlterTable
ALTER TABLE "StripeServicePayment" DROP COLUMN "price",
ADD COLUMN     "unitPrice" MONEY;
