import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { Company, PaymentStatus } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';
import stripeModule, { Stripe } from 'stripe';

import { PrismaService } from '@/common/prisma.service';

import { CreateCheckoutSessionData } from '@/schemas/payment';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);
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

    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const session = await stripe.checkout.sessions.create({
        ui_mode: 'embedded',
        line_items: visits[0].visitParts.map((visitPart) => {
          return {
            price: visitPart.service.unit?.stripePriceId as string,
            quantity: visitPart.numberOfUnits
          };
        }),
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
    const stripeGatewayConfig = await this.prisma.stripeGatewayConfig.findFirst(
      {
        where: {
          companyId
        }
      }
    );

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

    const stripe = await this.getStripe(companyId);

    if (!stripe || !stripeSignature || !body) {
      this.logger.error(`Stripe webhook not found for company ${companyId}`);
      return null;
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
