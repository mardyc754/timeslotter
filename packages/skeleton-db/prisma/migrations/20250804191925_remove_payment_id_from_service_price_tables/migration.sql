/*
  Warnings:

  - You are about to drop the column `paymentId` on the `ServiceExtraRequirementPrice` table. All the data in the column will be lost.
  - You are about to drop the column `paymentId` on the `ServicePrice` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ServiceExtraRequirementPrice" DROP COLUMN "paymentId";

-- AlterTable
ALTER TABLE "ServicePrice" DROP COLUMN "paymentId";
