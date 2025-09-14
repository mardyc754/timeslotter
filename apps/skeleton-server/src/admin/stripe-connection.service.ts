import { StripeService } from '@/admin/stripe.service';
import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { includeServiceExtraRequirements } from '@/tenancy/prisma/prismaQuery';
import {
  BadRequestException,
  Inject,
  Injectable,
  Logger
} from '@nestjs/common';
import { PrismaClient } from '@timeslotter/db-reservation-app';
import { UpdateStripeServicesForNewGatewayConfigData } from '@timeslotter/validation-schemas/api/payment';
import stripeModule from 'stripe';

import {
  getDefaultServiceExtraRequirementStripeData,
  getDefaultServiceStripeData
} from '@/utils/services';

import { deactivateStripeProductAndPrices } from './utils/stripeUtils';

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
          },
          servicePrices: true
        }
      });

      for (const service of companyServices) {
        await this.prisma.$transaction(async (tx) => {
          const stripeProduct = await stripe.products.create({
            name: service.name,
            unit_label: service.unit?.shortName,
            default_price_data: {
              currency: 'pln',
              unit_amount: (service.unit?.price?.toNumber() ?? 0) * 100
            }
          });

          const servicePrices = service.servicePrices.toSorted(
            (a, b) => b.version - a.version
          );

          for (const servicePrice of servicePrices.slice(1)) {
            const createdPrice = await stripe.prices.create({
              product: stripeProduct.id,
              unit_amount: servicePrice.unitPrice
                ? servicePrice.unitPrice.toNumber() * 100
                : undefined,
              currency: 'pln'
            });

            await tx.servicePrice.update({
              where: { id: servicePrice.id },
              data: {
                stripeProductId: stripeProduct.id,
                stripePriceId: createdPrice.id ?? null
              }
            });
          }

          await tx.servicePrice.update({
            where: { id: servicePrices[0]!.id },
            data: {
              stripeProductId: stripeProduct.id,
              stripePriceId: stripeProduct.default_price?.toString() ?? null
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
          },
          include: {
            serviceExtraRequirementPrices: true
          }
        });

      for (const serviceExtraRequirement of companyExtraRequirements) {
        await this.prisma.$transaction(async (tx) => {
          const stripeProduct = await stripe.products.create({
            name: serviceExtraRequirement.name,
            default_price_data: {
              currency: 'pln',
              unit_amount:
                (serviceExtraRequirement?.price?.toNumber() ?? 0) * 100
            }
          });

          const serviceExtraRequirementPrices =
            serviceExtraRequirement.serviceExtraRequirementPrices.toSorted(
              (a, b) => b.version - a.version
            );

          for (const serviceExtraRequirementPrice of serviceExtraRequirementPrices.slice(
            1
          )) {
            const createdPrice = await stripe.prices.create({
              product: stripeProduct.id,
              unit_amount: serviceExtraRequirementPrice.unitPrice
                ? serviceExtraRequirementPrice.unitPrice.toNumber() * 100
                : undefined,
              currency: 'pln'
            });

            await tx.serviceExtraRequirementPrice.update({
              where: { id: serviceExtraRequirementPrice.id },
              data: {
                stripeProductId: stripeProduct.id,
                stripePriceId: createdPrice.id ?? null
              }
            });
          }

          if (!serviceExtraRequirementPrices[0]) return;

          await tx.serviceExtraRequirementPrice.update({
            where: {
              id: serviceExtraRequirementPrices[0].id
            },
            data: {
              stripeProductId: stripeProduct.id,
              stripePriceId: stripeProduct.default_price?.toString() ?? null
            }
          });
        });
      }

      const frequencies = await this.prisma.frequency.findMany({
        where: {
          NOT: {
            discountPercentage: { equals: 0 }
          }
        }
      });

      for (const frequency of frequencies) {
        await this.prisma.$transaction(async (tx) => {
          const stripeCoupon = await stripe.coupons.create({
            duration: 'once',
            percent_off: frequency.discountPercentage,
            currency: 'pln'
          });

          await tx.frequency.update({
            where: { id: frequency.id },
            data: {
              stripeCouponId: stripeCoupon.id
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
          unit: true,
          servicePrices: true
        }
      });

      for (const service of companyServices ?? []) {
        const { stripeProductId, stripePriceId } =
          getDefaultServiceStripeData(service) ?? {};
        await this.prisma.$transaction(async (tx) => {
          if (!stripeProductId) {
            return;
          }

          try {
            await deactivateStripeProductAndPrices(
              stripe,
              stripeProductId,
              stripePriceId ?? null,
              service.servicePrices.map((sp) => sp.stripePriceId)
            );
          } catch (error) {
            this.logger.warn(
              `Error deactivating service ${service.id} in Stripe: ${error}`
            );
          }

          await tx.servicePrice.updateMany({
            where: { stripeProductId: stripeProductId },
            data: {
              stripeProductId: null,
              stripePriceId: null
            }
          });
        });

        // disconnect extra requirements with defined stripe product id
        const companyExtraRequirements =
          await this.prisma.serviceExtraRequirement.findMany({
            ...includeServiceExtraRequirements
          });

        for (const serviceExtraRequirement of companyExtraRequirements) {
          const { stripeProductId, stripePriceId } =
            getDefaultServiceExtraRequirementStripeData(
              serviceExtraRequirement
            ) ?? {};

          await this.prisma.$transaction(async (tx) => {
            try {
              if (!stripeProductId) {
                return;
              }
              await deactivateStripeProductAndPrices(
                stripe,
                stripeProductId,
                stripePriceId ?? null,
                serviceExtraRequirement.serviceExtraRequirementPrices.map(
                  (sp) => sp.stripePriceId
                )
              );
            } catch (error) {
              this.logger.warn(
                `Error deactivating extra requirement ${serviceExtraRequirement.id} in Stripe: ${error}`
              );
            }

            await tx.serviceExtraRequirementPrice.updateMany({
              where: { stripeProductId: stripeProductId },
              data: {
                stripeProductId: null,
                stripePriceId: null
              }
            });
          });
        }
      }

      const frequencies = await this.prisma.frequency.findMany({
        where: {
          NOT: {
            discountPercentage: { equals: 0 }
          }
        }
      });

      for (const frequency of frequencies) {
        await this.prisma.$transaction(async (tx) => {
          await stripe.coupons.del(frequency.stripeCouponId!);

          await tx.frequency.update({
            where: { id: frequency.id },
            data: {
              stripeCouponId: null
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
        unit: {
          select: {
            id: true,
            shortName: true,
            price: true
          }
        },
        servicePrices: true
      }
    });

    for (const service of companyServices ?? []) {
      const { stripeProductId, stripePriceId } =
        getDefaultServiceStripeData(service) ?? {};

      if (!stripeProductId) {
        continue;
      }

      await deactivateStripeProductAndPrices(
        oldStripe,
        stripeProductId,
        stripePriceId ?? null,
        service.servicePrices.map((sp) => sp.stripePriceId)
      );

      const stripeProduct = await newStripe.products.create({
        name: service.name,
        unit_label: service.unit?.shortName,
        default_price_data: {
          currency: 'pln',
          unit_amount: (service.unit?.price?.toNumber() ?? 0) * 100
        }
      });

      const servicePrices = service.servicePrices.toSorted(
        (a, b) => b.version - a.version
      );

      for (const servicePrice of servicePrices.slice(1)) {
        const createdPrice = await newStripe.prices.create({
          product: stripeProduct.id,
          unit_amount: servicePrice.unitPrice
            ? servicePrice.unitPrice.toNumber() * 100
            : undefined,
          currency: 'pln'
        });

        await this.prisma.servicePrice.update({
          where: { id: servicePrice.id },
          data: {
            stripeProductId: stripeProduct.id,
            stripePriceId: createdPrice.id ?? null
          }
        });
      }

      await this.prisma.servicePrice.update({
        where: { id: servicePrices[0]!.id },
        data: {
          stripeProductId: stripeProduct.id,
          stripePriceId: stripeProduct.default_price?.toString() ?? null
        }
      });
    }

    // update extra requirements with defined stripe product id
    const companyServiceExtraRequirements =
      await this.prisma.serviceExtraRequirement.findMany({
        include: {
          serviceExtraRequirementPrices: true
        }
      });

    for (const serviceExtraRequirement of companyServiceExtraRequirements) {
      const { stripeProductId, stripePriceId } =
        getDefaultServiceExtraRequirementStripeData(serviceExtraRequirement) ??
        {};

      await deactivateStripeProductAndPrices(
        oldStripe,
        stripeProductId!,
        stripePriceId ?? null,
        serviceExtraRequirement.serviceExtraRequirementPrices.map(
          (sp) => sp.stripePriceId
        )
      );

      const stripeProduct = await newStripe.products.create({
        name: serviceExtraRequirement.name,
        default_price_data: {
          currency: 'pln',
          unit_amount: (serviceExtraRequirement.price?.toNumber() ?? 0) * 100
        }
      });

      const serviceExtraRequirementPrices =
        serviceExtraRequirement.serviceExtraRequirementPrices.toSorted(
          (a, b) => b.version - a.version
        );

      for (const serviceExtraRequirementPrice of serviceExtraRequirementPrices.slice(
        1
      )) {
        const createdPrice = await newStripe.prices.create({
          product: stripeProduct.id,
          unit_amount: serviceExtraRequirementPrice.unitPrice
            ? serviceExtraRequirementPrice.unitPrice.toNumber() * 100
            : undefined,
          currency: 'pln'
        });

        await this.prisma.serviceExtraRequirementPrice.update({
          where: { id: serviceExtraRequirementPrice.id },
          data: {
            stripeProductId: stripeProduct.id,
            stripePriceId: createdPrice.id ?? null
          }
        });
      }

      if (!serviceExtraRequirementPrices[0]) return;

      await this.prisma.serviceExtraRequirementPrice.update({
        where: {
          id: serviceExtraRequirementPrices[0].id
        },
        data: {
          stripeProductId: stripeProduct.id,
          stripePriceId: stripeProduct.default_price?.toString() ?? null
        }
      });
    }

    const frequencies = await this.prisma.frequency.findMany({
      where: {
        NOT: {
          discountPercentage: { equals: 0 }
        }
      }
    });

    for (const frequency of frequencies) {
      await this.prisma.$transaction(async (tx) => {
        await oldStripe.coupons.del(frequency.stripeCouponId!);
        await newStripe.coupons.create({
          duration: 'once',
          percent_off: frequency.discountPercentage,
          currency: 'pln'
        });

        await tx.frequency.update({
          where: { id: frequency.id },
          data: {
            stripeCouponId: null
          }
        });
      });
    }
  }
}
