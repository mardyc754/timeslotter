/*
  Warnings:

  - You are about to drop the column `companyId` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `companyId` on the `EmailNotification` table. All the data in the column will be lost.
  - You are about to drop the column `companyId` on the `Service` table. All the data in the column will be lost.
  - You are about to drop the column `companyId` on the `SmsNotification` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `Client` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[notificationEventId]` on the table `EmailNotification` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[notificationEventId]` on the table `SmsNotification` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Client_companyId_email_key";

-- DropIndex
DROP INDEX "EmailNotification_companyId_notificationEventId_key";

-- DropIndex
DROP INDEX "SmsNotification_companyId_notificationEventId_key";

-- AlterTable
ALTER TABLE "Client" DROP COLUMN "companyId";

-- AlterTable
ALTER TABLE "EmailNotification" DROP COLUMN "companyId";

-- AlterTable
ALTER TABLE "Service" DROP COLUMN "companyId";

-- AlterTable
ALTER TABLE "SmsNotification" DROP COLUMN "companyId";

-- CreateIndex
CREATE UNIQUE INDEX "Client_email_key" ON "Client"("email");

-- CreateIndex
CREATE UNIQUE INDEX "EmailNotification_notificationEventId_key" ON "EmailNotification"("notificationEventId");

-- CreateIndex
CREATE UNIQUE INDEX "SmsNotification_notificationEventId_key" ON "SmsNotification"("notificationEventId");
