import { StripeService } from '@/payment/stripe.service';
import { ADMIN_PRISMA_CLIENT } from '@/tenant/tenant.module';
import {
  BadRequestException,
  Inject,
  Injectable,
  Logger
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import stripeModule from 'stripe';

import { Company } from '@/schemas/company';
import { UpdateStripeServicesForNewGatewayConfigData } from '@/schemas/payment';

@Injectable()
export class StripeServiceConnectionService {
  private logger = new Logger(StripeServiceConnectionService.name);

  constructor(
    private readonly stripeService: StripeService,
    @Inject(ADMIN_PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  private async handleStripeTransaction<T>(
    companyId: Company['id'],
    callback: (stripe: stripeModule) => Promise<T>
  ) {
    const stripe = await this.stripeService.getStripe(companyId);
    if (!stripe) {
      return null;
    }

    return await callback(stripe);
  }

  async connectAllServicesToGatewayConfig(companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const companyServices = await this.prisma.service.findMany({
        select: {
          id: true,
          name: true,
          unit: {
            select: {
              id: true,
              shortName: true,
              price: true
            }
          }
        }
      });

      for (const service of companyServices) {
        this.prisma.$transaction(async (tx) => {
          const stripeProduct = await stripe.products.create({
            name: service.name,
            unit_label: service.unit?.shortName,
            default_price_data: {
              currency: 'pln',
              unit_amount: (service.unit?.price?.toNumber() ?? 0) * 100
            }
          });

          await tx.service.update({
            where: { id: service.id },
            data: {
              stripeProductId: stripeProduct.id,
              unit: service.unit
                ? {
                    update: {
                      stripePriceId:
                        stripeProduct.default_price?.toString() ?? null
                    }
                  }
                : undefined
            }
          });
        });
      }
    });
  }

  async disconnectAllServicesFromGatewayConfig(companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const companyServices = await this.prisma.service.findMany({
        select: {
          id: true,
          name: true,
          stripeProductId: true,
          unit: {
            select: {
              id: true,
              shortName: true,
              stripePriceId: true
            }
          }
        }
      });

      for (const service of companyServices ?? []) {
        this.prisma.$transaction(async (tx) => {
          if (!service.stripeProductId) {
            return;
          }

          try {
            await stripe.products.update(service.stripeProductId, {
              active: false
            });

            if (service.unit?.stripePriceId) {
              await stripe.prices.update(service.unit.stripePriceId, {
                active: false
              });
            }
          } catch (error) {
            this.logger.warn(
              `Error deactivating service ${service.id} in Stripe: ${error}`
            );
          }
          await tx.service.update({
            where: { id: service.id },
            data: {
              stripeProductId: null,
              unit: service.unit
                ? {
                    update: {
                      stripePriceId: null
                    }
                  }
                : undefined
            }
          });
        });
      }
    });
  }

  async updateServicesToGatewayConfig(
    companyId: Company['id'],
    data: UpdateStripeServicesForNewGatewayConfigData
  ) {
    const newStripe = new stripeModule(data.stripeSecretKey);

    if (!newStripe) {
      throw new BadRequestException(
        `Wrong Stripe credentials for company ${companyId}`
      );
    }

    const oldStripe = await this.stripeService.getStripe(companyId);
    if (!oldStripe) {
      throw new BadRequestException(
        `Old Stripe credentials not found for company ${companyId}`
      );
    }

    const companyServices = await this.prisma.service.findMany({
      select: {
        id: true,
        name: true,
        stripeProductId: true,
        unit: {
          select: {
            id: true,
            shortName: true,
            stripePriceId: true,
            price: true
          }
        }
      }
    });

    for (const service of companyServices ?? []) {
      if (!service.stripeProductId) {
        continue;
      }
      await oldStripe.products.update(service.stripeProductId, {
        active: false
      });

      if (service.unit?.stripePriceId) {
        await oldStripe.prices.update(service.unit.stripePriceId, {
          active: false
        });
      }

      const stripeProduct = await newStripe.products.create({
        name: service.name,
        unit_label: service.unit?.shortName,
        default_price_data: {
          currency: 'pln',
          unit_amount: (service.unit?.price?.toNumber() ?? 0) * 100
        }
      });

      await this.prisma.service.update({
        where: { id: service.id },
        data: {
          stripeProductId: stripeProduct.id,
          unit: service.unit
            ? {
                update: {
                  stripePriceId: stripeProduct.default_price?.toString() ?? null
                }
              }
            : undefined
        }
      });
    }
  }
}
