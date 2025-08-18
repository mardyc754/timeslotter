-- AlterTable
ALTER TABLE "BookingRules" ADD COLUMN     "freeWeekdays" INTEGER[] DEFAULT ARRAY[]::INTEGER[];
