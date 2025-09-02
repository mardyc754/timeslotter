-- DropForeignKey
ALTER TABLE "BookingRules" DROP CONSTRAINT "BookingRules_companyId_fkey";

-- DropForeignKey
ALTER TABLE "CompanyAddress" DROP CONSTRAINT "CompanyAddress_companyId_fkey";

-- DropForeignKey
ALTER TABLE "EmailServerConfig" DROP CONSTRAINT "EmailServerConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "SmsGatewayConfig" DROP CONSTRAINT "SmsGatewayConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "StripeGatewayConfig" DROP CONSTRAINT "StripeGatewayConfig_companyId_fkey";

-- AlterTable
ALTER TABLE "BookingRules" ADD COLUMN     "gapBetweenVisits" INTEGER NOT NULL DEFAULT 0;

-- AddForeignKey
ALTER TABLE "BookingRules" ADD CONSTRAINT "BookingRules_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailServerConfig" ADD CONSTRAINT "EmailServerConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsGatewayConfig" ADD CONSTRAINT "SmsGatewayConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StripeGatewayConfig" ADD CONSTRAINT "StripeGatewayConfig_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CompanyAddress" ADD CONSTRAINT "CompanyAddress_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
