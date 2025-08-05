/*
  Warnings:

  - A unique constraint covering the columns `[serviceExtraRequirementId,version]` on the table `ServiceExtraRequirementPrice` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[serviceId,version]` on the table `ServicePrice` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "ServiceExtraRequirementPrice_version_key";

-- DropIndex
DROP INDEX "ServicePrice_version_key";

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirementPrice_serviceExtraRequirementId_vers_key" ON "ServiceExtraRequirementPrice"("serviceExtraRequirementId", "version");

-- CreateIndex
CREATE UNIQUE INDEX "ServicePrice_serviceId_version_key" ON "ServicePrice"("serviceId", "version");
