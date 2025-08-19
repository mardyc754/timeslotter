-- AlterTable
ALTER TABLE "Frequency" ADD COLUMN     "stripeCouponId" VARCHAR(100);

-- AlterTable
ALTER TABLE "Reservation" ADD COLUMN     "frequencyDiscount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "stripeCouponId" VARCHAR(100);
