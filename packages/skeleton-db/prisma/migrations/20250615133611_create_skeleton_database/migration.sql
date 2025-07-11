-- CreateEnum
CREATE TYPE "Status" AS ENUM ('TO_BE_CONFIRMED', 'ACTIVE', 'CLOSED', 'TO_BE_CANCELLED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "FrequencyValue" AS ENUM ('ONCE', 'ONCE_A_WEEK', 'EVERY_TWO_WEEKS', 'ONCE_A_MONTH');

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
    "companyId" INTEGER NOT NULL,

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
    "frequency" "FrequencyValue" NOT NULL,
    "bookerId" INTEGER NOT NULL,
    "addressId" INTEGER NOT NULL,
    "bookerFirstName" VARCHAR(50) NOT NULL,
    "bookerLastName" VARCHAR(50) NOT NULL,
    "extraInfo" VARCHAR(500),

    CONSTRAINT "Reservation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Address" (
    "id" SERIAL NOT NULL,
    "street" VARCHAR(100) NOT NULL,
    "houseNumber" VARCHAR(6) NOT NULL,
    "postCode" VARCHAR(6) NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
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
CREATE TABLE "Service" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "minNumberOfUnitsIfPrimary" INTEGER,
    "minCostIfPrimary" MONEY,
    "unitId" INTEGER,
    "detergentsCost" MONEY DEFAULT 0,
    "companyId" INTEGER NOT NULL,
    "stripeProductId" VARCHAR(100),

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Unit" (
    "id" SERIAL NOT NULL,
    "shortName" VARCHAR(40) NOT NULL,
    "fullName" VARCHAR(60) NOT NULL,
    "price" MONEY NOT NULL,
    "duration" INTEGER NOT NULL,
    "stripePriceId" VARCHAR(100),

    CONSTRAINT "Unit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Frequency" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "value" "FrequencyValue" NOT NULL,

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
CREATE TABLE "EmailNotification" (
    "id" SERIAL NOT NULL,
    "subject" VARCHAR(100) NOT NULL,
    "emailBody" TEXT NOT NULL,
    "companyId" INTEGER NOT NULL,
    "notificationEventId" INTEGER NOT NULL,
    "enabledForClient" BOOLEAN NOT NULL DEFAULT false,
    "enabledForEmployee" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "EmailNotification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SmsNotification" (
    "id" SERIAL NOT NULL,
    "body" TEXT NOT NULL,
    "companyId" INTEGER NOT NULL,
    "notificationEventId" INTEGER NOT NULL,
    "enabledForClient" BOOLEAN NOT NULL DEFAULT false,
    "enabledForEmployee" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "SmsNotification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NotificationEvent" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "NotificationEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payment" (
    "id" SERIAL NOT NULL,
    "amount" MONEY NOT NULL,
    "status" "PaymentStatus" NOT NULL DEFAULT 'NOT_PAID',
    "visitId" INTEGER NOT NULL,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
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
CREATE TABLE "_FrequencyToService" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_FrequencyToService_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Client_companyId_email_key" ON "Client"("companyId", "email");

-- CreateIndex
CREATE UNIQUE INDEX "Reservation_name_key" ON "Reservation"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Reservation_addressId_key" ON "Reservation"("addressId");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_email_key" ON "Employee"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Service_unitId_key" ON "Service"("unitId");

-- CreateIndex
CREATE UNIQUE INDEX "Service_stripeProductId_key" ON "Service"("stripeProductId");

-- CreateIndex
CREATE UNIQUE INDEX "Unit_stripePriceId_key" ON "Unit"("stripePriceId");

-- CreateIndex
CREATE UNIQUE INDEX "Frequency_value_key" ON "Frequency"("value");

-- CreateIndex
CREATE UNIQUE INDEX "EmailNotification_companyId_notificationEventId_key" ON "EmailNotification"("companyId", "notificationEventId");

-- CreateIndex
CREATE UNIQUE INDEX "SmsNotification_companyId_notificationEventId_key" ON "SmsNotification"("companyId", "notificationEventId");

-- CreateIndex
CREATE UNIQUE INDEX "NotificationEvent_name_key" ON "NotificationEvent"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_visitId_key" ON "Payment"("visitId");

-- CreateIndex
CREATE INDEX "_EmployeeToService_B_index" ON "_EmployeeToService"("B");

-- CreateIndex
CREATE INDEX "_PrimarySecondaryService_B_index" ON "_PrimarySecondaryService"("B");

-- CreateIndex
CREATE INDEX "_FrequencyToService_B_index" ON "_FrequencyToService"("B");

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reservation" ADD CONSTRAINT "Reservation_bookerId_fkey" FOREIGN KEY ("bookerId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reservation" ADD CONSTRAINT "Reservation_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE CASCADE ON UPDATE CASCADE;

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
ALTER TABLE "EmailNotification" ADD CONSTRAINT "EmailNotification_notificationEventId_fkey" FOREIGN KEY ("notificationEventId") REFERENCES "NotificationEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SmsNotification" ADD CONSTRAINT "SmsNotification_notificationEventId_fkey" FOREIGN KEY ("notificationEventId") REFERENCES "NotificationEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "Visit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToService" ADD CONSTRAINT "_EmployeeToService_A_fkey" FOREIGN KEY ("A") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EmployeeToService" ADD CONSTRAINT "_EmployeeToService_B_fkey" FOREIGN KEY ("B") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PrimarySecondaryService" ADD CONSTRAINT "_PrimarySecondaryService_A_fkey" FOREIGN KEY ("A") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PrimarySecondaryService" ADD CONSTRAINT "_PrimarySecondaryService_B_fkey" FOREIGN KEY ("B") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FrequencyToService" ADD CONSTRAINT "_FrequencyToService_A_fkey" FOREIGN KEY ("A") REFERENCES "Frequency"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FrequencyToService" ADD CONSTRAINT "_FrequencyToService_B_fkey" FOREIGN KEY ("B") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;
