-- CreateEnum
CREATE TYPE "AuthType" AS ENUM ('LOCAL', 'GOOGLE');

-- CreateTable
CREATE TABLE "Manager" (
    "id" SERIAL NOT NULL,
    "firstName" VARCHAR(50),
    "lastName" VARCHAR(50),
    "email" VARCHAR(40) NOT NULL,
    "password" VARCHAR(60),
    "phone" VARCHAR(15),
    "authType" "AuthType" NOT NULL DEFAULT 'LOCAL',
    "oauthId" VARCHAR(100),
    "companyId" INTEGER,

    CONSTRAINT "Manager_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DatabaseConfig" (
    "id" SERIAL NOT NULL,
    "databaseUrl" VARCHAR(500) NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "DatabaseConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "phone" VARCHAR(15) NOT NULL,
    "email" VARCHAR(40) NOT NULL,
    "homepageMainTitle" VARCHAR(100) NOT NULL,
    "homepageSubTitle" VARCHAR(100) NOT NULL,
    "subdomain" VARCHAR(50) NOT NULL,
    "databaseConfigId" INTEGER,
    "managerId" INTEGER NOT NULL,
    "themePaletteId" INTEGER DEFAULT 1,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookingRules" (
    "id" SERIAL NOT NULL,
    "changed" BOOLEAN NOT NULL DEFAULT false,
    "availableSlotOffset" INTEGER NOT NULL DEFAULT 0,
    "workingFrom" TEXT NOT NULL,
    "workingTo" TEXT NOT NULL,
    "hoursWithoutFreeCancellation" INTEGER NOT NULL DEFAULT 0,
    "percentageToPayOnCancellation" INTEGER NOT NULL DEFAULT 0,
    "addressRequired" BOOLEAN NOT NULL DEFAULT false,
    "maximumBookingDaysAhead" INTEGER NOT NULL DEFAULT 30,
    "companyId" INTEGER NOT NULL,
    "freeWeekdays" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "minGapBetweenVisits" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "BookingRules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmailServerConfig" (
    "id" SERIAL NOT NULL,
    "host" TEXT NOT NULL,
    "port" INTEGER NOT NULL,
    "secure" BOOLEAN NOT NULL,
    "authUser" TEXT NOT NULL,
    "authPassword" TEXT NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "EmailServerConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SmsGatewayConfig" (
    "id" SERIAL NOT NULL,
    "accountSid" VARCHAR(100) NOT NULL,
    "authToken" VARCHAR(200) NOT NULL,
    "from" VARCHAR(50) NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "SmsGatewayConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StripeGatewayConfig" (
    "id" SERIAL NOT NULL,
    "stripeSecretKey" VARCHAR NOT NULL,
    "stripePublishableKey" VARCHAR NOT NULL,
    "stripeWebhookSecret" VARCHAR NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "StripeGatewayConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CompanyAddress" (
    "id" SERIAL NOT NULL,
    "street" VARCHAR(100) NOT NULL,
    "city" VARCHAR(100) NOT NULL,
    "houseNumber" VARCHAR(6) NOT NULL,
    "postCode" VARCHAR(6) NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "CompanyAddress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ThemePalette" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "ThemePalette_pkey" PRIMARY KEY ("id")
);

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
CREATE UNIQUE INDEX "Manager_email_key" ON "Manager"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Manager_oauthId_key" ON "Manager"("oauthId");

-- CreateIndex
CREATE UNIQUE INDEX "DatabaseConfig_databaseUrl_key" ON "DatabaseConfig"("databaseUrl");

-- CreateIndex
CREATE UNIQUE INDEX "DatabaseConfig_companyId_key" ON "DatabaseConfig"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_subdomain_key" ON "Company"("subdomain");

-- CreateIndex
CREATE UNIQUE INDEX "Company_databaseConfigId_key" ON "Company"("databaseConfigId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_managerId_key" ON "Company"("managerId");

-- CreateIndex
CREATE UNIQUE INDEX "BookingRules_companyId_key" ON "BookingRules"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "EmailServerConfig_companyId_key" ON "EmailServerConfig"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "SmsGatewayConfig_companyId_key" ON "SmsGatewayConfig"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "StripeGatewayConfig_companyId_key" ON "StripeGatewayConfig"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "CompanyAddress_companyId_key" ON "CompanyAddress"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "ThemePalette_name_key" ON "ThemePalette"("name");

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

-- AddForeignKey
ALTER TABLE "DatabaseConfig" ADD CONSTRAINT "DatabaseConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "Manager"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_themePaletteId_fkey" FOREIGN KEY ("themePaletteId") REFERENCES "ThemePalette"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingRules" ADD CONSTRAINT "BookingRules_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailServerConfig" ADD CONSTRAINT "EmailServerConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsGatewayConfig" ADD CONSTRAINT "SmsGatewayConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StripeGatewayConfig" ADD CONSTRAINT "StripeGatewayConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CompanyAddress" ADD CONSTRAINT "CompanyAddress_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailNotification" ADD CONSTRAINT "EmailNotification_notificationEventId_fkey" FOREIGN KEY ("notificationEventId") REFERENCES "NotificationEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailNotification" ADD CONSTRAINT "EmailNotification_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsNotification" ADD CONSTRAINT "SmsNotification_notificationEventId_fkey" FOREIGN KEY ("notificationEventId") REFERENCES "NotificationEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsNotification" ADD CONSTRAINT "SmsNotification_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
