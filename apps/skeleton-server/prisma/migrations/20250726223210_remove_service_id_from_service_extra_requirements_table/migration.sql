/*
  Warnings:

  - You are about to drop the column `serviceId` on the `ServiceExtraRequirement` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "ServiceExtraRequirement_serviceId_key";

-- AlterTable
ALTER TABLE "ServiceExtraRequirement" DROP COLUMN "serviceId";
