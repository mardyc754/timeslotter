import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { decrypt } from '@timeslotter/cryptography';
import { catchError, firstValueFrom } from 'rxjs';
import stripeModule from 'stripe';

import { ADMIN_BACKEND_BASE_URL } from '@/common/constants';

import { Company } from '@/schemas/company';

@Injectable()
export class StripeService {
  private logger = new Logger(StripeService.name);

  constructor(private readonly httpService: HttpService) {}

  // stripe config may come from admin app
  // or different service
  async getStripe(companyId: Company['id']) {
    const { data: stripeGatewayConfig } = await firstValueFrom(
      this.httpService
        .get<{
          stripeSecretKey: string | null;
        }>(`${ADMIN_BACKEND_BASE_URL}/stripe-gateway-config/${companyId}`)
        .pipe(
          catchError((error) => {
            this.logger.error(`Error fetching Stripe config: ${error.message}`);
            throw new BadRequestException(
              `Could not fetch Stripe config for company ${companyId}`
            );
          })
        )
    );

    if (!stripeGatewayConfig.stripeSecretKey) {
      this.logger.warn(`No Stripe secret key found for company ${companyId}.`);
      return null;
    }

    return new stripeModule(decrypt(stripeGatewayConfig.stripeSecretKey));
  }
}
