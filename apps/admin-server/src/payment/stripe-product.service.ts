import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { Company, Service } from '@prisma/admin-client';
import { decrypt, encrypt } from '@timeslotter/cryptography';
import stripeModule, { Stripe } from 'stripe';

import { PrismaService } from '@/common/prisma.service';
import { ServiceWithUnit } from '@/common/prismaTypes';

import { PaymentGatewayConfigData } from '@/schemas/company';

import { serviceUnit } from '@/queries/serviceQuery';

@Injectable()
export class StripeProductService {
  private logger = new Logger(StripeProductService.name);

  constructor(private prisma: PrismaService) {}

  private async getStripe(companyId: Company['id']) {
    const stripeGatewayConfig = await this.prisma.stripeGatewayConfig.findFirst(
      {
        where: {
          companyId
        }
      }
    );

    if (!stripeGatewayConfig) {
      this.logger.error(
        `Stripe gateway config not found for company ${companyId}`
      );
      return null;
    }

    return new stripeModule(decrypt(stripeGatewayConfig.stripeSecretKey));
  }

  private async handleStripeTransaction<T>(
    companyId: Company['id'],
    callback: (stripe: stripeModule) => Promise<T>
  ) {
    const stripe = await this.getStripe(companyId);
    if (!stripe) {
      return null;
    }

    return await callback(stripe);
  }

  async createService(payload: ServiceWithUnit, companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const { name } = payload;

      try {
        return await stripe.products.create({
          name,
          unit_label: payload.unit?.shortName,
          default_price_data: {
            currency: 'pln',
            unit_amount: (payload.unit?.price?.toNumber() ?? 0) * 100
          }
        });
      } catch (error) {
        this.logger.error(`Error creating service: ${error}`);
        throw error;
      }
    });
  }

  async updateStripeProductId(
    createdService: Service,
    createdServicePaymentInfo: Stripe.Product
  ) {
    return await this.prisma.service.update({
      where: { id: createdService.id },
      data: {
        stripeProductId: createdServicePaymentInfo.id,
        unit: {
          update: {
            stripePriceId:
              createdServicePaymentInfo.default_price?.toString() ?? null
          }
        }
      },
      include: {
        ...serviceUnit
      }
    });
  }

  async updateService(payload: ServiceWithUnit, companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const { id, name, stripeProductId, unit } = payload;

      if (!stripeProductId) {
        this.logger.verbose(
          `Service ${id} does not have a Stripe product ID, creating service instead.`
        );

        return await this.createService(payload, companyId);
      }

      try {
        return await stripe.products.update(stripeProductId, {
          name: name,
          unit_label: payload.unit?.shortName,
          default_price: unit?.stripePriceId ?? undefined

          // default_price_data: {
          //   currency: 'pln',
          //   unit_amount: (payload.serviceUnit?.price?.toNumber() ?? 0) * 100
          // }
        });
      } catch (error) {
        this.logger.error(`Error updating service: ${error}`);
        throw error;
      }
    });
  }

  async connectAllServicesToGatewayConfig(companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const companyServices = await this.prisma.company.findUnique({
        where: { id: companyId },
        select: {
          services: {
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
          }
        }
      });

      for (const service of companyServices?.services ?? []) {
        this.prisma.$transaction(async (prisma) => {
          const stripeProduct = await stripe.products.create({
            name: service.name,
            unit_label: service.unit?.shortName,
            default_price_data: {
              currency: 'pln',
              unit_amount: (service.unit?.price?.toNumber() ?? 0) * 100
            }
          });

          await prisma.service.update({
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
      const companyServices = await this.prisma.company.findUnique({
        where: { id: companyId },
        select: {
          services: {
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
          }
        }
      });

      for (const service of companyServices?.services ?? []) {
        this.prisma.$transaction(async (prisma) => {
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
          await prisma.service.update({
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
    data: PaymentGatewayConfigData
  ) {
    const newStripe = new stripeModule(data.stripeSecretKey);

    if (!newStripe) {
      throw new BadRequestException(
        `Wrong Stripe credentials for company ${companyId}`
      );
    }

    const oldStripe = await this.getStripe(companyId);
    if (!oldStripe) {
      throw new BadRequestException(
        `Old Stripe credentials not found for company ${companyId}`
      );
    }

    const companyServices = await this.prisma.company.findUnique({
      where: { id: companyId },
      select: {
        services: {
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
        }
      }
    });

    const updatedConfig = await this.prisma.$transaction(
      async (prisma) => {
        for (const service of companyServices?.services ?? []) {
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

          await prisma.service.update({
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
        }

        return await prisma.stripeGatewayConfig.update({
          where: { companyId },
          data: {
            ...data,
            companyId,
            stripePublishableKey: encrypt(data.stripePublishableKey),
            stripeSecretKey: encrypt(data.stripeSecretKey),
            stripeWebhookSecret: encrypt(data.stripeWebhookSecret)
          }
        });
      },
      { timeout: 100000 }
    );

    return updatedConfig;
  }
}
