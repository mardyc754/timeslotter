/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `ServiceExtraRequirement` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `VisitExtraRequirement` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirement_name_key" ON "ServiceExtraRequirement"("name");

-- CreateIndex
CREATE UNIQUE INDEX "VisitExtraRequirement_name_key" ON "VisitExtraRequirement"("name");
