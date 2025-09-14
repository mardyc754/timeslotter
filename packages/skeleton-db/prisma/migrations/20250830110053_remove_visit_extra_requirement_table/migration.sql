/*
  Warnings:

  - You are about to drop the column `emailBody` on the `EmailNotification` table. All the data in the column will be lost.
  - You are about to alter the column `name` on the `NotificationEvent` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to drop the `VisitExtraRequirement` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `name` to the `ServiceExtraRequirementPrice` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "VisitExtraRequirement" DROP CONSTRAINT "VisitExtraRequirement_visitId_fkey";

-- AlterTable
ALTER TABLE "EmailNotification" DROP COLUMN "emailBody";

-- AlterTable
ALTER TABLE "NotificationEvent" ALTER COLUMN "name" SET DATA TYPE VARCHAR(100);

-- AlterTable
ALTER TABLE "ServiceExtraRequirementPrice" ADD COLUMN     "name" VARCHAR(100) NOT NULL;

-- DropTable
DROP TABLE "VisitExtraRequirement";
