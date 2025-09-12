-- CreateEnum
CREATE TYPE "Status" AS ENUM ('TO_BE_CONFIRMED', 'ACTIVE', 'CLOSED', 'TO_BE_CANCELLED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "FrequencyValue" AS ENUM ('ONCE', 'ONCE_A_WEEK', 'EVERY_TWO_WEEKS', 'ONCE_A_MONTH');

-- CreateEnum
CREATE TYPE "ReoccurrenceType" AS ENUM ('DAY', 'WEEK', 'MONTH');

-- CreateEnum
CREATE TYPE "AuthType" AS ENUM ('LOCAL', 'GOOGLE');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('NOT_PAID', 'PAID');

-- CreateTable
CREATE TABLE "Client" (
    "id" SERIAL NOT NULL,
    "firstName" VARCHAR(50),
    "lastName" VARCHAR(50),
    "email" VARCHAR(40) NOT NULL,
    "password" VARCHAR(60),
    "phone" VARCHAR(15),
    "authType" "AuthType" NOT NULL DEFAULT 'LOCAL',
    "oauthId" VARCHAR(100),

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visit" (
    "id" SERIAL NOT NULL,
    "reservationId" INTEGER NOT NULL,
    "canDateBeChanged" BOOLEAN NOT NULL DEFAULT true,
    "paymentId" INTEGER,

    CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reservation" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "frequencyId" INTEGER NOT NULL,
    "frequencyDiscount" INTEGER NOT NULL DEFAULT 0,
    "stripeCouponId" VARCHAR(100),
    "bookerId" INTEGER NOT NULL,
    "addressId" INTEGER,
    "bookerFirstName" VARCHAR(50) NOT NULL,
    "bookerLastName" VARCHAR(50) NOT NULL,
    "extraInfo" VARCHAR(500),

    CONSTRAINT "Reservation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReservationAddress" (
    "id" SERIAL NOT NULL,
    "street" VARCHAR(100) NOT NULL,
    "houseNumber" VARCHAR(6) NOT NULL,
    "postCode" VARCHAR(6) NOT NULL,
    "city" VARCHAR(50) NOT NULL,
    "reservationId" INTEGER NOT NULL,

    CONSTRAINT "ReservationAddress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Employee" (
    "id" SERIAL NOT NULL,
    "firstName" VARCHAR(50),
    "lastName" VARCHAR(50),
    "email" VARCHAR(40) NOT NULL,
    "password" VARCHAR(60),
    "phone" VARCHAR(15),
    "authType" "AuthType" NOT NULL DEFAULT 'LOCAL',
    "oauthId" VARCHAR(100),

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmployeeRating" (
    "id" SERIAL NOT NULL,
    "rating" INTEGER NOT NULL,
    "employeeId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "clientId" INTEGER NOT NULL,

    CONSTRAINT "EmployeeRating_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Service" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "orderedInUnits" BOOLEAN NOT NULL DEFAULT false,
    "minNumberOfUnitsIfPrimary" INTEGER,
    "minCostIfPrimary" MONEY,
    "unitId" INTEGER,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceExtraRequirement" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" VARCHAR(500),
    "price" MONEY,

    CONSTRAINT "ServiceExtraRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Unit" (
    "id" SERIAL NOT NULL,
    "shortName" VARCHAR(40) NOT NULL,
    "fullName" VARCHAR(60) NOT NULL,
    "price" MONEY NOT NULL,
    "duration" INTEGER NOT NULL,

    CONSTRAINT "Unit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Frequency" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "reoccurrence" INTEGER NOT NULL,
    "reoccurrenceType" "ReoccurrenceType",
    "discountPercentage" INTEGER NOT NULL DEFAULT 0,
    "stripeCouponId" VARCHAR(100),

    CONSTRAINT "Frequency_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReservationService" (
    "reservationId" INTEGER NOT NULL,
    "serviceId" INTEGER NOT NULL,
    "isMainServiceForReservation" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "ReservationService_pkey" PRIMARY KEY ("reservationId","serviceId")
);

-- CreateTable
CREATE TABLE "VisitPart" (
    "id" SERIAL NOT NULL,
    "visitId" INTEGER NOT NULL,
    "serviceId" INTEGER NOT NULL,
    "employeeId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'TO_BE_CONFIRMED',
    "cost" MONEY NOT NULL,
    "numberOfUnits" INTEGER NOT NULL,

    CONSTRAINT "VisitPart_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payment" (
    "id" SERIAL NOT NULL,
    "amount" MONEY NOT NULL,
    "status" "PaymentStatus" NOT NULL DEFAULT 'NOT_PAID',
    "visitId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServicePrice" (
    "id" SERIAL NOT NULL,
    "serviceId" INTEGER NOT NULL,
    "stripePriceId" VARCHAR(100),
    "stripeProductId" VARCHAR(100),
    "unitPrice" MONEY,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "ServicePrice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceExtraRequirementPrice" (
    "id" SERIAL NOT NULL,
    "serviceExtraRequirementId" INTEGER NOT NULL,
    "stripePriceId" VARCHAR(100),
    "stripeProductId" VARCHAR(100),
    "unitPrice" MONEY,
    "name" VARCHAR(100) NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "ServiceExtraRequirementPrice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_EmployeeToService" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_EmployeeToService_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PrimarySecondaryService" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_PrimarySecondaryService_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ServiceToServiceExtraRequirement" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ServiceToServiceExtraRequirement_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_FrequencyToService" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_FrequencyToService_AB_pkey" PRIMARY KEY ("A","B")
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
CREATE UNIQUE INDEX "Client_email_key" ON "Client"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Reservation_name_key" ON "Reservation"("name");

-- CreateIndex
CREATE UNIQUE INDEX "ReservationAddress_reservationId_key" ON "ReservationAddress"("reservationId");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_email_key" ON "Employee"("email");

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeRating_employeeId_clientId_key" ON "EmployeeRating"("employeeId", "clientId");

-- CreateIndex
CREATE UNIQUE INDEX "Service_unitId_key" ON "Service"("unitId");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirement_name_key" ON "ServiceExtraRequirement"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Frequency_reoccurrence_reoccurrenceType_key" ON "Frequency"("reoccurrence", "reoccurrenceType");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_visitId_key" ON "Payment"("visitId");

-- CreateIndex
CREATE UNIQUE INDEX "ServicePrice_serviceId_version_key" ON "ServicePrice"("serviceId", "version");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirementPrice_serviceExtraRequirementId_vers_key" ON "ServiceExtraRequirementPrice"("serviceExtraRequirementId", "version");

-- CreateIndex
CREATE INDEX "_EmployeeToService_B_index" ON "_EmployeeToService"("B");

-- CreateIndex
CREATE INDEX "_PrimarySecondaryService_B_index" ON "_PrimarySecondaryService"("B");

-- CreateIndex
CREATE INDEX "_ServiceToServiceExtraRequirement_B_index" ON "_ServiceToServiceExtraRequirement"("B");

-- CreateIndex
CREATE INDEX "_FrequencyToService_B_index" ON "_FrequencyToService"("B");

-- CreateIndex
CREATE INDEX "_PaymentToServicePrice_B_index" ON "_PaymentToServicePrice"("B");

-- CreateIndex
CREATE INDEX "_PaymentToServiceExtraRequirementPrice_B_index" ON "_PaymentToServiceExtraRequirementPrice"("B");

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reservation" ADD CONSTRAINT "Reservation_frequencyId_fkey" FOREIGN KEY ("frequencyId") REFERENCES "Frequency"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reservation" ADD CONSTRAINT "Reservation_bookerId_fkey" FOREIGN KEY ("bookerId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReservationAddress" ADD CONSTRAINT "ReservationAddress_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmployeeRating" ADD CONSTRAINT "EmployeeRating_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmployeeRating" ADD CONSTRAINT "EmployeeRating_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Service" ADD CONSTRAINT "Service_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "Unit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReservationService" ADD CONSTRAINT "ReservationService_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReservationService" ADD CONSTRAINT "ReservationService_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VisitPart" ADD CONSTRAINT "VisitPart_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "Visit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VisitPart" ADD CONSTRAINT "VisitPart_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VisitPart" ADD CONSTRAINT "VisitPart_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "Visit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServicePrice" ADD CONSTRAINT "ServicePrice_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceExtraRequirementPrice" ADD CONSTRAINT "ServiceExtraRequirementPrice_serviceExtraRequirementId_fkey" FOREIGN KEY ("serviceExtraRequirementId") REFERENCES "ServiceExtraRequirement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToService" ADD CONSTRAINT "_EmployeeToService_A_fkey" FOREIGN KEY ("A") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToService" ADD CONSTRAINT "_EmployeeToService_B_fkey" FOREIGN KEY ("B") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PrimarySecondaryService" ADD CONSTRAINT "_PrimarySecondaryService_A_fkey" FOREIGN KEY ("A") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PrimarySecondaryService" ADD CONSTRAINT "_PrimarySecondaryService_B_fkey" FOREIGN KEY ("B") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ServiceToServiceExtraRequirement" ADD CONSTRAINT "_ServiceToServiceExtraRequirement_A_fkey" FOREIGN KEY ("A") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ServiceToServiceExtraRequirement" ADD CONSTRAINT "_ServiceToServiceExtraRequirement_B_fkey" FOREIGN KEY ("B") REFERENCES "ServiceExtraRequirement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FrequencyToService" ADD CONSTRAINT "_FrequencyToService_A_fkey" FOREIGN KEY ("A") REFERENCES "Frequency"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FrequencyToService" ADD CONSTRAINT "_FrequencyToService_B_fkey" FOREIGN KEY ("B") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServicePrice" ADD CONSTRAINT "_PaymentToServicePrice_A_fkey" FOREIGN KEY ("A") REFERENCES "Payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServicePrice" ADD CONSTRAINT "_PaymentToServicePrice_B_fkey" FOREIGN KEY ("B") REFERENCES "ServicePrice"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServiceExtraRequirementPrice" ADD CONSTRAINT "_PaymentToServiceExtraRequirementPrice_A_fkey" FOREIGN KEY ("A") REFERENCES "Payment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PaymentToServiceExtraRequirementPrice" ADD CONSTRAINT "_PaymentToServiceExtraRequirementPrice_B_fkey" FOREIGN KEY ("B") REFERENCES "ServiceExtraRequirementPrice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
