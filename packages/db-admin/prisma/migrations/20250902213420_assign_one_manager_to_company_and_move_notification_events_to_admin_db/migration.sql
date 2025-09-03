/*
  Warnings:

  - A unique constraint covering the columns `[managerId]` on the table `Company` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `managerId` to the `Company` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Manager" DROP CONSTRAINT "Manager_companyId_fkey";

-- AlterTable
ALTER TABLE "Company" ADD COLUMN     "managerId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "EmailNotification" (
    "id" SERIAL NOT NULL,
    "subject" VARCHAR(100) NOT NULL,
    "notificationEventId" INTEGER NOT NULL,
    "enabledForClient" BOOLEAN NOT NULL DEFAULT false,
    "enabledForEmployee" BOOLEAN NOT NULL DEFAULT false,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "EmailNotification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SmsNotification" (
    "id" SERIAL NOT NULL,
    "body" TEXT NOT NULL,
    "notificationEventId" INTEGER NOT NULL,
    "enabledForClient" BOOLEAN NOT NULL DEFAULT false,
    "enabledForEmployee" BOOLEAN NOT NULL DEFAULT false,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "SmsNotification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NotificationEvent" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,

    CONSTRAINT "NotificationEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EmailNotification_notificationEventId_key" ON "EmailNotification"("notificationEventId");

-- CreateIndex
CREATE UNIQUE INDEX "EmailNotification_notificationEventId_companyId_key" ON "EmailNotification"("notificationEventId", "companyId");

-- CreateIndex
CREATE UNIQUE INDEX "SmsNotification_notificationEventId_key" ON "SmsNotification"("notificationEventId");

-- CreateIndex
CREATE UNIQUE INDEX "SmsNotification_notificationEventId_companyId_key" ON "SmsNotification"("notificationEventId", "companyId");

-- CreateIndex
CREATE UNIQUE INDEX "NotificationEvent_name_key" ON "NotificationEvent"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Company_managerId_key" ON "Company"("managerId");

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "Manager"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailNotification" ADD CONSTRAINT "EmailNotification_notificationEventId_fkey" FOREIGN KEY ("notificationEventId") REFERENCES "NotificationEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailNotification" ADD CONSTRAINT "EmailNotification_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsNotification" ADD CONSTRAINT "SmsNotification_notificationEventId_fkey" FOREIGN KEY ("notificationEventId") REFERENCES "NotificationEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsNotification" ADD CONSTRAINT "SmsNotification_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
