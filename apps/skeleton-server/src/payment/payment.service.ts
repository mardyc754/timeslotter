import { Injectable, Logger } from '@nestjs/common';
import { Company } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';
import stripeModule from 'stripe';

import { PrismaService } from '@/common/prisma.service';

import { CreateCheckoutSessionData } from '@/schemas/payment';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);
  // private stripe = new stripeModule(process.env.STRIPE_SECRET_KEY as string);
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
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const session = await stripe.checkout.sessions.create({
        ui_mode: 'embedded',
        line_items: checkoutSessionData
          .filter((item) => !!item.unit?.stripePriceId)
          .map((item) => {
            return {
              price: item.unit?.stripePriceId as string,
              quantity: item.visitParts.reduce((acc, part) => {
                return acc + part.numberOfUnits;
              }, 0)
            };
          }),
        mode: 'payment', // TODO: handle recurring payments
        redirect_on_completion: 'if_required', // the frontend will handle the redirect
        // return_url: `${process.env.FRONTEND_BASE_URL}/order-service/success?session_id={CHECKOUT_SESSION_ID}`
        return_url: `http://localhost:3000/order-service/success?session_id={CHECKOUT_SESSION_ID}`
      });

      return { clientSecret: session.client_secret };
    });
  }

  async getSessionStatus(companyId: Company['id'], sessionId: string) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      return {
        status: session.status,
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
}
