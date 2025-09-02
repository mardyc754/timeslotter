/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `ThemePalette` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ThemePalette_name_key" ON "ThemePalette"("name");
