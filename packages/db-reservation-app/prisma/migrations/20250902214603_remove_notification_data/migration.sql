/*
  Warnings:

  - You are about to drop the `EmailNotification` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `NotificationEvent` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SmsNotification` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "EmailNotification" DROP CONSTRAINT "EmailNotification_notificationEventId_fkey";

-- DropForeignKey
ALTER TABLE "SmsNotification" DROP CONSTRAINT "SmsNotification_notificationEventId_fkey";

-- DropTable
DROP TABLE "EmailNotification";

-- DropTable
DROP TABLE "NotificationEvent";

-- DropTable
DROP TABLE "SmsNotification";
