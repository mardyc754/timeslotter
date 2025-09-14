/*
  Warnings:

  - A unique constraint covering the columns `[reoccurrence,reoccurrenceType,name]` on the table `Frequency` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Frequency_reoccurrence_reoccurrenceType_key";

-- CreateIndex
CREATE UNIQUE INDEX "Frequency_reoccurrence_reoccurrenceType_name_key" ON "Frequency"("reoccurrence", "reoccurrenceType", "name");
