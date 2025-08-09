/*
  Warnings:

  - You are about to drop the column `stripeProductId` on the `Service` table. All the data in the column will be lost.
  - You are about to drop the column `stripePriceId` on the `ServiceExtraRequirement` table. All the data in the column will be lost.
  - You are about to drop the column `stripeProductId` on the `ServiceExtraRequirement` table. All the data in the column will be lost.
  - You are about to drop the column `priceId` on the `ServiceExtraRequirementPrice` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `ServiceExtraRequirementPrice` table. All the data in the column will be lost.
  - You are about to drop the column `priceId` on the `ServicePrice` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `ServicePrice` table. All the data in the column will be lost.
  - You are about to drop the column `stripePriceId` on the `Unit` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Service_stripeProductId_key";

-- DropIndex
DROP INDEX "ServiceExtraRequirement_stripePriceId_key";

-- DropIndex
DROP INDEX "ServiceExtraRequirement_stripeProductId_key";

-- DropIndex
DROP INDEX "Unit_stripePriceId_key";

-- AlterTable
ALTER TABLE "Service" DROP COLUMN "stripeProductId";

-- AlterTable
ALTER TABLE "ServiceExtraRequirement" DROP COLUMN "stripePriceId",
DROP COLUMN "stripeProductId";

-- AlterTable
ALTER TABLE "ServiceExtraRequirementPrice" DROP COLUMN "priceId",
DROP COLUMN "productId",
ADD COLUMN     "stripePriceId" VARCHAR(100),
ADD COLUMN     "stripeProductId" VARCHAR(100);

-- AlterTable
ALTER TABLE "ServicePrice" DROP COLUMN "priceId",
DROP COLUMN "productId",
ADD COLUMN     "stripePriceId" VARCHAR(100),
ADD COLUMN     "stripeProductId" VARCHAR(100);

-- AlterTable
ALTER TABLE "Unit" DROP COLUMN "stripePriceId";
