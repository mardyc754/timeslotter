-- DropForeignKey
ALTER TABLE "BookingRules" DROP CONSTRAINT "BookingRules_companyId_fkey";

-- DropForeignKey
ALTER TABLE "CompanyAddress" DROP CONSTRAINT "CompanyAddress_companyId_fkey";

-- DropForeignKey
ALTER TABLE "DatabaseConfig" DROP CONSTRAINT "DatabaseConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "EmailServerConfig" DROP CONSTRAINT "EmailServerConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "SmsGatewayConfig" DROP CONSTRAINT "SmsGatewayConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "StripeGatewayConfig" DROP CONSTRAINT "StripeGatewayConfig_companyId_fkey";

-- AlterTable
ALTER TABLE "Company" ALTER COLUMN "themePaletteId" SET DEFAULT 1;

-- CreateTable
CREATE TABLE "GoogleOAuth2Credentials" (
    "id" SERIAL NOT NULL,
    "googleClientId" VARCHAR(100) NOT NULL,
    "googleClientSecret" VARCHAR(100) NOT NULL,
    "googleRedirectUri" VARCHAR(200) NOT NULL,
    "companyId" INTEGER NOT NULL,

    CONSTRAINT "GoogleOAuth2Credentials_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GoogleOAuth2Credentials_companyId_key" ON "GoogleOAuth2Credentials"("companyId");

-- AddForeignKey
ALTER TABLE "DatabaseConfig" ADD CONSTRAINT "DatabaseConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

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
ALTER TABLE "GoogleOAuth2Credentials" ADD CONSTRAINT "GoogleOAuth2Credentials_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
