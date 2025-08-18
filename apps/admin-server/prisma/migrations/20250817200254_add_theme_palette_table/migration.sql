-- AlterTable
ALTER TABLE "Company" ADD COLUMN     "themePaletteId" INTEGER;

-- CreateTable
CREATE TABLE "ThemePalette" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "ThemePalette_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_themePaletteId_fkey" FOREIGN KEY ("themePaletteId") REFERENCES "ThemePalette"("id") ON DELETE SET NULL ON UPDATE CASCADE;
