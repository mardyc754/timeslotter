import { Injectable } from '@nestjs/common';
import stripeModule from 'stripe';

import { CreateCheckoutSessionData } from '@/schemas/payment';

@Injectable()
export class PaymentService {
  private stripe = new stripeModule(process.env.STRIPE_SECRET_KEY as string);

  async createCheckoutSession(checkoutSessionData: CreateCheckoutSessionData) {
    const session = await this.stripe.checkout.sessions.create({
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
  }

  async getSessionStatus(sessionId: string) {
    const session = await this.stripe.checkout.sessions.retrieve(sessionId);
    return {
      status: session.status,
      customer_email: session.customer_email
    };
  }
}
