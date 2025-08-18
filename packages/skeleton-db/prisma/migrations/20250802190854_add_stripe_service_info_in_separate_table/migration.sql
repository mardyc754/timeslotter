/*
  Warnings:

  - You are about to drop the column `stripePriceId` on the `VisitExtraRequirement` table. All the data in the column will be lost.
  - You are about to drop the column `stripeProductId` on the `VisitExtraRequirement` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "VisitExtraRequirement" DROP COLUMN "stripePriceId",
DROP COLUMN "stripeProductId";

-- CreateTable
CREATE TABLE "StripeServicePayment" (
    "id" SERIAL NOT NULL,
    "serviceId" INTEGER NOT NULL,
    "priceId" VARCHAR(100),
    "stripeProductId" VARCHAR(100),
    "price" MONEY,
    "paymentId" INTEGER NOT NULL,

    CONSTRAINT "StripeServicePayment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StripeServiceExtraRequirementPayment" (
    "id" SERIAL NOT NULL,
    "serviceExtraRequirementId" INTEGER NOT NULL,
    "priceId" VARCHAR(100),
    "stripeProductId" VARCHAR(100),
    "price" MONEY,
    "paymentId" INTEGER NOT NULL,

    CONSTRAINT "StripeServiceExtraRequirementPayment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "StripeServicePayment" ADD CONSTRAINT "StripeServicePayment_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StripeServicePayment" ADD CONSTRAINT "StripeServicePayment_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "Payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StripeServiceExtraRequirementPayment" ADD CONSTRAINT "StripeServiceExtraRequirementPayment_serviceExtraRequireme_fkey" FOREIGN KEY ("serviceExtraRequirementId") REFERENCES "ServiceExtraRequirement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StripeServiceExtraRequirementPayment" ADD CONSTRAINT "StripeServiceExtraRequirementPayment_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "Payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
