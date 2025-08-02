import { StripeService } from '@/admin/stripe.service';
import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import {
  BadRequestException,
  Inject,
  Injectable,
  Logger
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { UpdateStripeServicesForNewGatewayConfigData } from '@timeslotter/validation-schemas/api/payment';
import stripeModule from 'stripe';

@Injectable()
export class StripeConnectionService {
  private logger = new Logger(StripeConnectionService.name);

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

  async connectAllServicesToGatewayConfig(tenantId: string) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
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

      // connect extra requirements with defined price
      const companyExtraRequirements =
        await this.prisma.serviceExtraRequirement.findMany({
          where: {
            NOT: {
              price: {
                equals: null
              }
            }
          }
        });

      for (const serviceExtraRequirement of companyExtraRequirements) {
        this.prisma.$transaction(async (tx) => {
          const stripeProduct = await stripe.products.create({
            name: serviceExtraRequirement.name,
            default_price_data: {
              currency: 'pln',
              unit_amount:
                (serviceExtraRequirement?.price?.toNumber() ?? 0) * 100
            }
          });

          await tx.serviceExtraRequirement.update({
            where: { id: serviceExtraRequirement.id },
            data: {
              stripeProductId: stripeProduct.id,
              stripePriceId: stripeProduct.default_price?.toString() ?? null
            }
          });
        });
      }
    });
  }

  async disconnectAllServicesFromGatewayConfig(tenantId: string) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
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

      // disconnect extra requirements with defined stripe product id
      const companyExtraRequirements =
        await this.prisma.serviceExtraRequirement.findMany({
          where: {
            NOT: {
              stripeProductId: {
                equals: null
              }
            }
          }
        });

      for (const serviceExtraRequirement of companyExtraRequirements) {
        this.prisma.$transaction(async (tx) => {
          try {
            await stripe.products.update(
              serviceExtraRequirement.stripeProductId!,
              {
                active: false
              }
            );

            await stripe.prices.update(serviceExtraRequirement.stripePriceId!, {
              active: false
            });
          } catch (error) {
            this.logger.warn(
              `Error deactivating extra requirement ${serviceExtraRequirement.id} in Stripe: ${error}`
            );
          }

          await tx.serviceExtraRequirement.update({
            where: { id: serviceExtraRequirement.id },
            data: {
              stripeProductId: null,
              stripePriceId: null
            }
          });
        });
      }
    });
  }

  async updateServicesToGatewayConfig(
    tenantId: string,
    data: UpdateStripeServicesForNewGatewayConfigData
  ) {
    const newStripe = new stripeModule(data.stripeSecretKey);

    if (!newStripe) {
      throw new BadRequestException(
        `Wrong Stripe credentials for company ${tenantId}`
      );
    }

    const oldStripe = await this.stripeService.getStripe(tenantId);
    if (!oldStripe) {
      throw new BadRequestException(
        `Old Stripe credentials not found for company ${tenantId}`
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

    // update extra requirements with defined stripe product id
    const companyServiceExtraRequirements =
      await this.prisma.serviceExtraRequirement.findMany({
        where: {
          NOT: {
            stripeProductId: {
              equals: null
            }
          }
        }
      });

    for (const serviceExtraRequirement of companyServiceExtraRequirements) {
      if (!serviceExtraRequirement.stripeProductId) {
        continue;
      }

      await oldStripe.products.update(serviceExtraRequirement.stripeProductId, {
        active: false
      });

      if (serviceExtraRequirement.stripePriceId) {
        await oldStripe.prices.update(serviceExtraRequirement.stripePriceId, {
          active: false
        });
      }

      const stripeProduct = await newStripe.products.create({
        name: serviceExtraRequirement.name,
        default_price_data: {
          currency: 'pln',
          unit_amount: (serviceExtraRequirement.price?.toNumber() ?? 0) * 100
        }
      });

      await this.prisma.serviceExtraRequirement.update({
        where: { id: serviceExtraRequirement.id },
        data: {
          stripeProductId: stripeProduct.id,
          stripePriceId: stripeProduct.default_price?.toString() ?? null
        }
      });
    }
  }
}
