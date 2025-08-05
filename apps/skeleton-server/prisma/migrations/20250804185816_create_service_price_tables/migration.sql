/*
  Warnings:

  - You are about to drop the `StripeServiceExtraRequirementPayment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `StripeServicePayment` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "StripeServiceExtraRequirementPayment" DROP CONSTRAINT "StripeServiceExtraRequirementPayment_paymentId_fkey";

-- DropForeignKey
ALTER TABLE "StripeServiceExtraRequirementPayment" DROP CONSTRAINT "StripeServiceExtraRequirementPayment_serviceExtraRequireme_fkey";

-- DropForeignKey
ALTER TABLE "StripeServicePayment" DROP CONSTRAINT "StripeServicePayment_paymentId_fkey";

-- DropForeignKey
ALTER TABLE "StripeServicePayment" DROP CONSTRAINT "StripeServicePayment_serviceId_fkey";

-- DropTable
DROP TABLE "StripeServiceExtraRequirementPayment";

-- DropTable
DROP TABLE "StripeServicePayment";

-- CreateTable
CREATE TABLE "ServicePrice" (
    "id" SERIAL NOT NULL,
    "serviceId" INTEGER NOT NULL,
    "priceId" VARCHAR(100),
    "productId" VARCHAR(100),
    "unitPrice" MONEY,
    "paymentId" INTEGER NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "ServicePrice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceExtraRequirementPrice" (
    "id" SERIAL NOT NULL,
    "serviceExtraRequirementId" INTEGER NOT NULL,
    "priceId" VARCHAR(100),
    "productId" VARCHAR(100),
    "unitPrice" MONEY,
    "paymentId" INTEGER NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "ServiceExtraRequirementPrice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_PaymentToServicePrice" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PaymentToServicePrice_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PaymentToServiceExtraRequirementPrice" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PaymentToServiceExtraRequirementPrice_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "ServicePrice_version_key" ON "ServicePrice"("version");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirementPrice_version_key" ON "ServiceExtraRequirementPrice"("version");

-- CreateIndex
CREATE INDEX "_PaymentToServicePrice_B_index" ON "_PaymentToServicePrice"("B");

-- CreateIndex
CREATE INDEX "_PaymentToServiceExtraRequirementPrice_B_index" ON "_PaymentToServiceExtraRequirementPrice"("B");

-- AddForeignKey
ALTER TABLE "ServicePrice" ADD CONSTRAINT "ServicePrice_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceExtraRequirementPrice" ADD CONSTRAINT "ServiceExtraRequirementPrice_serviceExtraRequirementId_fkey" FOREIGN KEY ("serviceExtraRequirementId") REFERENCES "ServiceExtraRequirement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServicePrice" ADD CONSTRAINT "_PaymentToServicePrice_A_fkey" FOREIGN KEY ("A") REFERENCES "Payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServicePrice" ADD CONSTRAINT "_PaymentToServicePrice_B_fkey" FOREIGN KEY ("B") REFERENCES "ServicePrice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServiceExtraRequirementPrice" ADD CONSTRAINT "_PaymentToServiceExtraRequirementPrice_A_fkey" FOREIGN KEY ("A") REFERENCES "Payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServiceExtraRequirementPrice" ADD CONSTRAINT "_PaymentToServiceExtraRequirementPrice_B_fkey" FOREIGN KEY ("B") REFERENCES "ServiceExtraRequirementPrice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
