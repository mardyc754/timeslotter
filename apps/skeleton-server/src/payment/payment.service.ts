import { CompanyService } from '@/company/company.service';
import { visitEvent } from '@/notification/base/constants';
import { VisitPaidEvent } from '@/notification/events/visit-paid.event';
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PaymentStatus } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';
import stripeModule, { Stripe } from 'stripe';

import { PrismaService } from '@/common/prisma.service';
import {
  selectClientWithCompany,
  visitPartWithEmployeeAndService
} from '@/common/prismaQuery';

import { Company } from '@/schemas/company';
import { CreateCheckoutSessionData } from '@/schemas/payment';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);
  constructor(
    private prisma: PrismaService,
    private readonly companyService: CompanyService,
    private eventEmitter: EventEmitter2
  ) {}

  private async getStripeGatewayConfig(companyId: Company['id']): Promise<{
    stripeSecretKey: string;
    stripePublishableKey: string;
    stripeWebhookSecret: string;
  } | null> {
    const stripeGatewayConfig = await this.companyService
      .getCompanyById(companyId)
      .then((company) =>
        company?.stripeGatewayConfig
          ? {
              stripeSecretKey: decrypt(
                company.stripeGatewayConfig.stripeSecretKey
              ),
              stripePublishableKey: decrypt(
                company.stripeGatewayConfig.stripePublishableKey
              ),
              stripeWebhookSecret: decrypt(
                company.stripeGatewayConfig.stripeWebhookSecret
              )
            }
          : null
      );

    if (!stripeGatewayConfig) {
      this.logger.error(
        `Stripe gateway config not found for company ${companyId}`
      );
      return null;
    }

    return {
      stripeSecretKey: decrypt(stripeGatewayConfig.stripeSecretKey),
      stripePublishableKey: decrypt(stripeGatewayConfig.stripePublishableKey),
      stripeWebhookSecret: decrypt(stripeGatewayConfig.stripeWebhookSecret)
    };
  }

  private async getStripe(companyId: Company['id']) {
    const stripeGatewayConfig = await this.getStripeGatewayConfig(companyId);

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

  async createCheckoutSession(
    companyId: Company['id'],
    checkoutSessionData: CreateCheckoutSessionData
  ) {
    const { visits } = checkoutSessionData;

    if (!visits || visits.length === 0) {
      this.logger.error(
        `No visits provided for checkout session creation for company ${companyId}`
      );
      return null;
    }

    const serviceSummaryMap = new Map<
      number,
      { serviceId: number; price: number; quantity: number; priceId?: string }
    >();

    for (const visit of visits) {
      for (const part of visit.visitParts) {
        const serviceId = part.service.id;

        if (!serviceSummaryMap.has(serviceId)) {
          serviceSummaryMap.set(serviceId, {
            serviceId,
            price: 0,
            priceId: part.service.unit?.stripePriceId ?? undefined,
            quantity: 0
          });
        }

        const current = serviceSummaryMap.get(serviceId)!;
        current.price += part.cost;
        current.quantity += part.numberOfUnits;
      }
    }

    const serviceSummary = Array.from(serviceSummaryMap.values()).filter(
      (item) => !!item.priceId
    );

    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const session = await stripe.checkout.sessions.create({
        ui_mode: 'embedded',
        line_items: serviceSummary.map(({ priceId, quantity }) => ({
          price: priceId,
          quantity
        })),
        mode: 'payment', // TODO: handle recurring payments
        redirect_on_completion: 'never', // the frontend will handle the redirect
        // return_url: `${process.env.FRONTEND_BASE_URL}/order-service/success?session_id={CHECKOUT_SESSION_ID}`
        // return_url: 'http://localhost:3000/order-service/success'
        metadata: {
          visitIds: visits.map((visit) => visit.id).join(',')
        } // store visitIds to update payment status later
      });

      return { clientSecret: session.client_secret };
    });
  }

  async getSessionStatus(companyId: Company['id'], sessionId: string) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      return {
        status: session.status,
        paymentStatus: session.payment_status,
        customer_email: session.customer_email
      };
    });
  }

  async getPublishableKey(companyId: Company['id']) {
    const stripeGatewayConfig = await this.getStripeGatewayConfig(companyId);

    return {
      publishableKey: stripeGatewayConfig
        ? decrypt(stripeGatewayConfig.stripePublishableKey)
        : null
    };
  }

  async handleWebhook(
    companyId: Company['id'],
    stripeSignature: string,
    body: string | Buffer
  ) {
    if (!stripeSignature || !body) {
      this.logger.error(
        `Stripe webhook signature or body is missing for company ${companyId}`
      );
      throw new BadRequestException(
        `Stripe webhook signature or body is missing for company ${companyId}`
      );
    }

    const stripeGatewayConfig = await this.getStripeGatewayConfig(companyId);

    if (!stripeGatewayConfig) {
      this.logger.error(
        `Stripe gateway config not found for company ${companyId}`
      );
      return null;
    }

    const stripe = await this.getStripe(companyId);

    if (!stripe) {
      throw new NotFoundException(
        `Stripe webhook not found for company ${companyId}`
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        stripeSignature,
        decrypt(stripeGatewayConfig.stripeWebhookSecret)
      );
    } catch (err) {
      if (err instanceof Error) {
        this.logger.error(
          `Error constructing Stripe webhook event for company ${companyId}: ${err.message}`
        );
        throw new BadRequestException(
          `Error constructing Stripe webhook event for company ${companyId}: ${err.message}`
        );
      }

      throw new BadRequestException(
        `Error constructing Stripe webhook event for company ${companyId}`
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        const visitIdsString = session.metadata?.visitIds;

        if (!visitIdsString) {
          this.logger.error(
            `Visit ids not found in session metadata for company ${companyId}`
          );
          return null;
        }

        const visitIds = visitIdsString.split(',').map(Number);

        await this.prisma.payment.updateMany({
          where: {
            visit: {
              id: { in: visitIds }
            },
            status: PaymentStatus.NOT_PAID
          },
          data: {
            status: PaymentStatus.PAID
          }
        });

        const paidVisits = await this.prisma.visit.findMany({
          where: {
            id: { in: visitIds }
          },
          include: {
            payment: {
              select: {
                status: true
              }
            },
            visitParts: visitPartWithEmployeeAndService,
            reservation: {
              include: {
                client: selectClientWithCompany
              }
            }
          }
        });

        const companyData = await this.companyService.getCompanyById(companyId);

        // TODO: differentiate between created visit and reservation
        // just in case not to create 52 notifications for each visit :)
        paidVisits.slice(0, 1).forEach((visit) => {
          this.eventEmitter.emit(
            visitEvent.paid,
            new VisitPaidEvent(
              visit.reservation.client,
              visit,
              companyData,
              visit.reservation.name
            )
          );
        });
        // Fulfill the purchase...
        this.logger.log('Payment was successful');
        break;
      case 'checkout.session.async_payment_succeeded':
        // Payment succeeded but requires action
        this.logger.log('Payment succeeded but requires action');
        break;
      case 'checkout.session.async_payment_failed':
        // Payment failed
        this.logger.log('Payment failed');
        break;
      case 'payment_intent.succeeded':
        // Payment succeeded
        this.logger.log('Payment succeeded');
        break;
      case 'payment_intent.payment_failed':
        // Payment failed
        this.logger.log('Payment failed');
        break;
      default:
        this.logger.warn(`Unhandled event type ${event.type}`);
        break;
    }
  }
}
