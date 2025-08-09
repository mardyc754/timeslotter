-- DropForeignKey
ALTER TABLE "BookingRules" DROP CONSTRAINT "BookingRules_companyId_fkey";

-- DropForeignKey
ALTER TABLE "EmailServerConfig" DROP CONSTRAINT "EmailServerConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "SmsGatewayConfig" DROP CONSTRAINT "SmsGatewayConfig_companyId_fkey";

-- DropForeignKey
ALTER TABLE "StripeGatewayConfig" DROP CONSTRAINT "StripeGatewayConfig_companyId_fkey";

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

-- CreateIndex
CREATE UNIQUE INDEX "CompanyAddress_companyId_key" ON "CompanyAddress"("companyId");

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
