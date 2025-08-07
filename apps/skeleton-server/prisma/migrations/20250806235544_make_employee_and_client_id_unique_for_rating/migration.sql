/*
  Warnings:

  - A unique constraint covering the columns `[employeeId,clientId]` on the table `EmployeeRating` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "EmployeeRating_employeeId_clientId_key" ON "EmployeeRating"("employeeId", "clientId");
