import { CompanyService } from '@/tenancy/company/company.service';
import { visitEvent } from '@/tenancy/notification/base/constants';
import { VisitPaidEvent } from '@/tenancy/notification/events/visit-paid.event';
import { PrismaService } from '@/tenancy/prisma/prisma.service';
import {
  selectClientWithCompany,
  visitPartWithEmployeeAndService
} from '@/tenancy/prisma/prismaQuery';
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PaymentStatus } from '@timeslotter/db-reservation-app';
import { CreateCheckoutSessionData } from '@timeslotter/validation-schemas/api/payment';
import stripeModule, { Stripe } from 'stripe';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);
  constructor(
    private readonly companyService: CompanyService,
    private readonly eventEmitter: EventEmitter2,
    private readonly tenantService: PrismaService
  ) {}

  private async getStripeGatewayConfig(tenantId: string) {
    const companyData =
      await this.companyService.getFullCompanyDataFromTenantId(tenantId);

    if (!companyData.stripeGatewayConfig) {
      this.logger.warn(
        `Stripe gateway config not found for company ${tenantId}`
      );
      return null;
    }

    const stripeGatewayConfig = companyData.stripeGatewayConfig;

    return {
      stripeSecretKey: stripeGatewayConfig.stripeSecretKey,
      stripePublishableKey: stripeGatewayConfig.stripePublishableKey,
      stripeWebhookSecret: stripeGatewayConfig.stripeWebhookSecret
    };
  }

  private async getStripe(tenantId: string) {
    const stripeGatewayConfig = await this.getStripeGatewayConfig(tenantId);

    if (!stripeGatewayConfig) {
      this.logger.warn(
        `Stripe gateway config not found for company ${tenantId}`
      );
      return null;
    }

    return new stripeModule(stripeGatewayConfig.stripeSecretKey);
  }

  private async handleStripeTransaction<T>(
    headers: Record<string, string>,
    callback: (stripe: stripeModule) => Promise<T>
  ) {
    const tenantId = headers['x-tenant-id'];
    if (!tenantId) {
      this.logger.warn(`Tenant id not found in headers for Stripe transaction`);
      return null;
    }

    const stripe = await this.getStripe(tenantId);
    if (!stripe) {
      return null;
    }

    return await callback(stripe);
  }

  async createCheckoutSession(
    checkoutSessionData: CreateCheckoutSessionData,
    headers: Record<string, string>
  ) {
    const { visits, stripeCouponId } = checkoutSessionData;

    if (!visits || visits.length === 0) {
      this.logger.warn(
        `No visits provided for checkout session creation for company ${headers['x-tenant-id']}`
      );
      return { clientSecret: null };
    }

    const lineItems: Array<Stripe.Checkout.SessionCreateParams.LineItem> = [];

    const payment = visits[0]!.payment;
    const servicePayments = payment.servicePayments;
    const serviceExtraRequirementPayments =
      payment.serviceExtraRequirementPayments;

    // create line items for each service based on the quantity for a given service
    // in visit parts
    for (const part of visits[0]!.visitParts) {
      const serviceId = part.serviceId;

      const servicePayment = servicePayments.find(
        (payment) => payment.serviceId === serviceId
      );

      if (!servicePayment?.stripePriceId) {
        continue; // skip if no priceId
      }

      const lineItem = lineItems.find(
        (item) => item.price === servicePayment?.stripePriceId
      );

      if (lineItem) {
        lineItem.quantity! += part.numberOfUnits;
      } else {
        lineItems.push({
          price: servicePayment?.stripePriceId,
          quantity: part.numberOfUnits
        });
      }
    }

    lineItems.push(
      ...serviceExtraRequirementPayments
        .filter((payment) => payment.stripePriceId)
        .map((payment) => ({
          price: payment.stripePriceId!,
          quantity: 1 // each extra requirement is added once per visit
        }))
    );

    return await this.handleStripeTransaction(headers, async (stripe) => {
      const session = await stripe.checkout.sessions.create({
        ui_mode: 'embedded',
        line_items: lineItems,
        discounts: stripeCouponId ? [{ coupon: stripeCouponId }] : undefined,
        mode: 'payment', // we only pay for the first visit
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

  async getSessionStatus(sessionId: string, headers: Record<string, string>) {
    return await this.handleStripeTransaction(headers, async (stripe) => {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      return {
        status: session.status,
        paymentStatus: session.payment_status,
        customer_email: session.customer_email
      };
    });
  }

  async getPublishableKey(headers: Record<string, string>) {
    const subdomain = headers['x-tenant-id'];
    if (!subdomain) {
      this.logger.warn(`Subdomain not found in headers for publishable key`);
      throw new BadRequestException('Subdomain not found in headers');
    }

    const stripeGatewayConfig = await this.getStripeGatewayConfig(subdomain);

    return {
      publishableKey: stripeGatewayConfig
        ? stripeGatewayConfig.stripePublishableKey
        : null
    };
  }

  async handleWebhook(
    subdomain: string,
    stripeSignature: string,
    body: string | Buffer
  ) {
    if (!stripeSignature || !body) {
      this.logger.error(
        `Stripe webhook signature or body is missing for company ${subdomain}`
      );
      throw new BadRequestException(
        `Stripe webhook signature or body is missing for company ${subdomain}`
      );
    }

    const prisma = await this.tenantService.getPrismaClient(subdomain);

    if (!prisma) {
      this.logger.error(`Prisma client not found for company ${subdomain}`);
      throw new BadRequestException(
        `Prisma client not found for company ${subdomain}`
      );
    }

    const stripeGatewayConfig = await this.getStripeGatewayConfig(subdomain);

    if (!stripeGatewayConfig) {
      this.logger.error(
        `Stripe gateway config not found for company ${subdomain}`
      );
      return null;
    }

    const stripe = await this.getStripe(subdomain);

    if (!stripe) {
      throw new NotFoundException(
        `Stripe webhook not found for company ${subdomain}`
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        stripeSignature,
        stripeGatewayConfig.stripeWebhookSecret
      );
    } catch (err) {
      if (err instanceof Error) {
        this.logger.error(
          `Error constructing Stripe webhook event for company ${subdomain}: ${err.message}`
        );
        throw new BadRequestException(
          `Error constructing Stripe webhook event for company ${subdomain}: ${err.message}`
        );
      }

      throw new BadRequestException(
        `Error constructing Stripe webhook event for company ${subdomain}`
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        const visitIdsString = session.metadata?.visitIds;

        if (!visitIdsString) {
          this.logger.warn(
            `Visit ids not found in session metadata for company ${subdomain}`
          );
          return null;
        }

        const visitIds = visitIdsString.split(',').map(Number);

        await prisma.payment.updateMany({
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

        const paidVisits = await prisma.visit.findMany({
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

        const companyData =
          await this.companyService.getCompanyFromTenantId(subdomain);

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
