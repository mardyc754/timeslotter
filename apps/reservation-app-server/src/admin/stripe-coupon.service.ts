import { StripeService } from '@/admin/stripe.service';
import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { Frequency, PrismaClient } from '@timeslotter/db-reservation-app';
import stripeModule, { Stripe } from 'stripe';

@Injectable()
export class StripeCouponService {
  private logger = new Logger(StripeCouponService.name);

  constructor(
    private readonly stripeService: StripeService,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  private async handleStripeTransaction<T>(
    tenantId: string,
    callback: (stripe: stripeModule) => Promise<T>
  ) {
    const stripe = await this.stripeService.getStripe(tenantId);
    if (!stripe) {
      return null;
    }

    return await callback(stripe);
  }

  async createDiscount(payload: Frequency, tenantId: string) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const { name } = payload;

      try {
        return await stripe.coupons.create({
          name,
          duration: 'once',
          percent_off: payload.discountPercentage
        });
      } catch (error) {
        this.logger.error(`Error creating service: ${error}`);
        throw error;
      }
    });
  }

  async updateFrequencyStripeCouponId(
    createdFrequency: Frequency,
    createdCoupon: Stripe.Coupon
  ) {
    return await this.prisma.frequency.update({
      where: { id: createdFrequency.id },
      data: {
        stripeCouponId: createdCoupon.id
      }
    });
  }

  async updateFrequency(
    existingFrequency: Frequency,
    updatedFrequency: Frequency,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      if (!existingFrequency.stripeCouponId) {
        this.logger.verbose(
          `Frequency ${existingFrequency.id} does not have a Stripe coupon ID, creating coupon instead.`
        );

        return await this.createDiscount(updatedFrequency, tenantId);
      }

      let stripeCouponId = existingFrequency.stripeCouponId;

      // If the discount percentage has changed, update the coupon
      if (
        (existingFrequency.discountPercentage !==
          updatedFrequency.discountPercentage &&
          (updatedFrequency.discountPercentage ?? 0) > 0) ||
        existingFrequency.name !== updatedFrequency.name
      ) {
        await stripe.coupons.del(stripeCouponId);

        stripeCouponId = (
          await stripe.coupons.create({
            name: updatedFrequency.name,
            duration: 'once',
            percent_off: updatedFrequency.discountPercentage
          })
        ).id;
      }

      try {
        return await stripe.coupons.retrieve(stripeCouponId);
      } catch (error) {
        this.logger.error(`Error updating service: ${error}`);
        throw error;
      }
    });
  }
}
