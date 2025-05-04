import { Injectable } from '@nestjs/common';
import stripeModule from 'stripe';

@Injectable()
export class PaymentService {
  private stripe = new stripeModule(process.env.STRIPE_SECRET_KEY as string);

  async createCheckoutSession() {
    const session = await this.stripe.checkout.sessions.create({
      ui_mode: 'embedded',
      line_items: [
        {
          // Provide the exact Price ID (e.g. price_1234) of the product you want to sell
          price: 'price_1RKfdSFtpZULRumWV7uSbTm3',
          quantity: 1
        }
      ],
      mode: 'payment',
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
