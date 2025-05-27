import { decrypt } from '@timeslotter/cryptography';

import { FullCompanyData } from '@/common/prismaTypes';

export function parseCompanyData(company: FullCompanyData | null) {
  if (!company) return null;

  return {
    ...company,
    emailServerConfig: company.emailServerConfig
      ? {
          ...company.emailServerConfig,
          authPassword: decrypt(company.emailServerConfig.authPassword)
        }
      : null,
    smsGatewayConfig: company.smsGatewayConfig
      ? {
          ...company.smsGatewayConfig,
          accountSid: decrypt(company.smsGatewayConfig.accountSid),
          authToken: decrypt(company.smsGatewayConfig.authToken)
        }
      : null,
    stripeGatewayConfig: company.stripeGatewayConfig
      ? {
          ...company.stripeGatewayConfig,
          stripePublishableKey: decrypt(
            company.stripeGatewayConfig.stripePublishableKey
          ),
          stripeSecretKey: decrypt(company.stripeGatewayConfig.stripeSecretKey),
          stripeWebhookSecret: decrypt(
            company.stripeGatewayConfig.stripeWebhookSecret
          )
        }
      : null
  };
}
