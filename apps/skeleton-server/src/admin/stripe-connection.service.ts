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

import {
  deactivateStripeProductAndPrices,
  isPriceSetForProduct
} from './utils/stripeUtils';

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
              price: true,
              stripePriceId: true
            }
          },
          stripeProductId: true,
          stripeServicePayments: true
        }
      });

      for (const service of companyServices) {
        const updatedService = await this.prisma.$transaction(async (tx) => {
          const stripeProduct = await stripe.products.create({
            name: service.name,
            unit_label: service.unit?.shortName,
            default_price_data: {
              currency: 'pln',
              unit_amount: (service.unit?.price?.toNumber() ?? 0) * 100
            }
          });

          return await tx.service.update({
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
            },
            include: {
              unit: true,
              stripeServicePayments: true
            }
          });
        });

        for (const stripeServicePayment of service.stripeServicePayments) {
          if (
            stripeServicePayment.unitPrice?.toString() ===
            service.unit?.price.toString()
          ) {
            await this.prisma.stripeServicePayment.upsert({
              where: {
                id: stripeServicePayment.id
                // payment: {
                //   status: PaymentStatus.NOT_PAID
                // }
              },
              update: {
                productId: updatedService.stripeProductId,
                priceId: updatedService.unit?.stripePriceId ?? null
              },
              create: {
                paymentId: stripeServicePayment.paymentId,
                serviceId: updatedService.id,
                productId: updatedService.stripeProductId,
                priceId: updatedService.unit?.stripePriceId ?? null
              }
            });
          } else if (
            !(await isPriceSetForProduct(
              stripe,
              updatedService.stripeProductId!,
              stripeServicePayment.unitPrice?.toNumber() ?? 0
            ))
          ) {
            // create a new non-default price for the service
            await this.prisma.$transaction(async (tx) => {
              const stripePrice = await stripe.prices.create({
                product: updatedService.stripeProductId!,
                unit_amount:
                  (stripeServicePayment.unitPrice?.toNumber() ?? 0) * 100,
                currency: 'pln'
              });

              await tx.stripeServicePayment.upsert({
                where: {
                  id: stripeServicePayment.id
                  // payment: {
                  //   status: PaymentStatus.NOT_PAID
                  // }
                },
                update: {
                  productId: updatedService.stripeProductId,
                  priceId: stripePrice.id
                },
                create: {
                  paymentId: stripeServicePayment.paymentId,
                  serviceId: updatedService.id,
                  productId: updatedService.stripeProductId,
                  priceId: stripePrice.id
                }
              });
            });
          }
        }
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
        const updatedExtraRequirement = await this.prisma.$transaction(
          async (tx) => {
            const stripeProduct = await stripe.products.create({
              name: serviceExtraRequirement.name,
              default_price_data: {
                currency: 'pln',
                unit_amount:
                  (serviceExtraRequirement?.price?.toNumber() ?? 0) * 100
              }
            });

            return await tx.serviceExtraRequirement.update({
              where: { id: serviceExtraRequirement.id },
              data: {
                stripeProductId: stripeProduct.id,
                stripePriceId: stripeProduct.default_price?.toString() ?? null
              },
              include: {
                stripeServiceExtraRequirementPayments: true
              }
            });
          }
        );

        for (const stripeServiceExtraRequirementPayment of updatedExtraRequirement.stripeServiceExtraRequirementPayments) {
          if (
            stripeServiceExtraRequirementPayment.unitPrice?.toString() ===
            updatedExtraRequirement.price?.toString()
          ) {
            await this.prisma.stripeServiceExtraRequirementPayment.upsert({
              where: {
                id: stripeServiceExtraRequirementPayment.id
                // payment: {
                //   status: PaymentStatus.NOT_PAID
                // }
              },
              update: {
                productId: updatedExtraRequirement.stripeProductId,
                priceId: updatedExtraRequirement.stripePriceId
              },
              create: {
                paymentId: stripeServiceExtraRequirementPayment.paymentId,
                serviceExtraRequirementId: updatedExtraRequirement.id,
                productId: updatedExtraRequirement.stripeProductId,
                priceId: updatedExtraRequirement.stripePriceId
              }
            });
          } else if (
            !(await isPriceSetForProduct(
              stripe,
              updatedExtraRequirement.stripeProductId!,
              stripeServiceExtraRequirementPayment.unitPrice?.toNumber() ?? 0
            ))
          ) {
            // create a new price for the service extra requirement
            await this.prisma.$transaction(async (tx) => {
              const stripePrice = await stripe.prices.create({
                product: updatedExtraRequirement.stripeProductId!,
                unit_amount:
                  (stripeServiceExtraRequirementPayment.unitPrice?.toNumber() ??
                    0) * 100,
                currency: 'pln'
              });

              await tx.stripeServiceExtraRequirementPayment.upsert({
                where: {
                  id: stripeServiceExtraRequirementPayment.id
                  // payment: {
                  //   status: PaymentStatus.NOT_PAID
                  // }
                },
                update: {
                  productId: updatedExtraRequirement.stripeProductId,
                  priceId: stripePrice.id
                },
                create: {
                  paymentId: stripeServiceExtraRequirementPayment.paymentId,
                  serviceExtraRequirementId: updatedExtraRequirement.id,
                  productId: updatedExtraRequirement.stripeProductId,
                  priceId: stripePrice.id
                }
              });
            });
          }
        }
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
          },
          stripeServicePayments: true
        }
      });

      for (const service of companyServices ?? []) {
        const updatedService = await this.prisma.$transaction(async (tx) => {
          if (!service.stripeProductId) {
            return;
          }

          try {
            await deactivateStripeProductAndPrices(
              stripe,
              service.stripeProductId,
              service.unit?.stripePriceId ?? null,
              service.stripeServicePayments.map((sp) => sp.priceId)
            );
          } catch (error) {
            this.logger.warn(
              `Error deactivating service ${service.id} in Stripe: ${error}`
            );
          }
          return await tx.service.update({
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
            },
            include: {
              stripeServicePayments: true
            }
          });
        });

        for (const stripeServicePayment of updatedService?.stripeServicePayments ??
          []) {
          await this.prisma.stripeServicePayment.update({
            where: {
              id: stripeServicePayment.id
            },
            data: {
              productId: null,
              priceId: null
            }
          });
        }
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
          },
          include: {
            stripeServiceExtraRequirementPayments: true
          }
        });

      for (const serviceExtraRequirement of companyExtraRequirements) {
        const updatedExtraRequirement = await this.prisma.$transaction(
          async (tx) => {
            try {
              await deactivateStripeProductAndPrices(
                stripe,
                serviceExtraRequirement.stripeProductId!,
                serviceExtraRequirement.stripePriceId ?? null,
                serviceExtraRequirement.stripeServiceExtraRequirementPayments.map(
                  (sp) => sp.priceId
                )
              );
            } catch (error) {
              this.logger.warn(
                `Error deactivating extra requirement ${serviceExtraRequirement.id} in Stripe: ${error}`
              );
            }

            return await tx.serviceExtraRequirement.update({
              where: { id: serviceExtraRequirement.id },
              data: {
                stripeProductId: null,
                stripePriceId: null
              },
              include: {
                stripeServiceExtraRequirementPayments: true
              }
            });
          }
        );

        for (const stripeServiceExtraRequirementPayment of updatedExtraRequirement?.stripeServiceExtraRequirementPayments ??
          []) {
          await this.prisma.stripeServiceExtraRequirementPayment.update({
            where: {
              id: stripeServiceExtraRequirementPayment.id
              // payment: {
              //   status: PaymentStatus.NOT_PAID
              // }
            },
            data: {
              productId: null,
              priceId: null
            }
          });
        }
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
        },
        stripeServicePayments: true
      }
    });

    for (const service of companyServices ?? []) {
      if (!service.stripeProductId) {
        continue;
      }

      await deactivateStripeProductAndPrices(
        oldStripe,
        service.stripeProductId,
        service.unit?.stripePriceId ?? null,
        service.stripeServicePayments.map((sp) => sp.priceId)
      );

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

      const stripeServicePayments =
        await this.prisma.stripeServicePayment.findMany({
          where: {
            serviceId: service.id
            // payment: {
            //   status: PaymentStatus.NOT_PAID
            // }
          }
        });

      for (const stripeServicePayment of stripeServicePayments) {
        if (
          stripeServicePayment.unitPrice?.toString() ===
          service.unit?.price.toString()
        ) {
          await this.prisma.stripeServicePayment.update({
            where: {
              id: stripeServicePayment.id
              // payment: {
              //   status: PaymentStatus.NOT_PAID
              // }
            },
            data: {
              productId: stripeProduct.id,
              priceId: service.unit?.stripePriceId ?? null
            }
          });
        } else if (
          !(await isPriceSetForProduct(
            newStripe,
            stripeProduct.id,
            stripeServicePayment.unitPrice?.toNumber() ?? 0
          ))
        ) {
          await this.prisma.$transaction(async (tx) => {
            // create a new price for the service
            const stripePrice = await newStripe.prices.create({
              product: stripeProduct.id,
              unit_amount:
                (stripeServicePayment.unitPrice?.toNumber() ?? 0) * 100,
              currency: 'pln'
            });

            await tx.stripeServicePayment.update({
              where: {
                id: stripeServicePayment.id
                // payment: {
                //   status: PaymentStatus.NOT_PAID
                // }
              },
              data: {
                productId: stripeProduct.id,
                priceId: stripePrice.id
              }
            });
          });
        }
      }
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
        },
        include: {
          stripeServiceExtraRequirementPayments: true
        }
      });

    for (const serviceExtraRequirement of companyServiceExtraRequirements) {
      await deactivateStripeProductAndPrices(
        oldStripe,
        serviceExtraRequirement.stripeProductId!,
        serviceExtraRequirement.stripePriceId ?? null,
        serviceExtraRequirement.stripeServiceExtraRequirementPayments.map(
          (sp) => sp.priceId
        )
      );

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

      const stripeServiceExtraRequirementPayments =
        await this.prisma.stripeServiceExtraRequirementPayment.findMany({
          where: {
            serviceExtraRequirementId: serviceExtraRequirement.id
            // payment: {
            //   status: PaymentStatus.NOT_PAID
            // }
          }
        });

      for (const stripeServiceExtraRequirementPayment of stripeServiceExtraRequirementPayments) {
        if (
          stripeServiceExtraRequirementPayment.unitPrice?.toString() ===
          serviceExtraRequirement.price?.toString()
        ) {
          await this.prisma.stripeServiceExtraRequirementPayment.update({
            where: {
              id: stripeServiceExtraRequirementPayment.id
              // payment: {
              //   status: PaymentStatus.NOT_PAID
              // }
            },
            data: {
              productId: stripeProduct.id,
              priceId: serviceExtraRequirement.stripePriceId
            }
          });
        } else if (
          !(await isPriceSetForProduct(
            newStripe,
            stripeProduct.id,
            stripeServiceExtraRequirementPayment.unitPrice?.toNumber() ?? 0
          ))
        ) {
          await this.prisma.$transaction(async (tx) => {
            // create a new price for the service extra requirement
            const stripePrice = await newStripe.prices.create({
              product: stripeProduct.id,
              unit_amount:
                (stripeServiceExtraRequirementPayment.unitPrice?.toNumber() ??
                  0) * 100,
              currency: 'pln'
            });

            await tx.stripeServiceExtraRequirementPayment.update({
              where: {
                id: stripeServiceExtraRequirementPayment.id
                // payment: {
                //   status: PaymentStatus.NOT_PAID
                // }
              },
              data: {
                productId: stripeProduct.id,
                priceId: stripePrice.id
              }
            });
          });
        }
      }
    }
  }
}
