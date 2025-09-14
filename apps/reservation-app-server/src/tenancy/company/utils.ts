import { decrypt } from '@timeslotter/cryptography';
import { FullCompany } from '@timeslotter/validation-schemas/api/company';

export function parseCompanyData(company: FullCompany) {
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

export function getEssentialCompanyData(company: FullCompany) {
  return {
    id: company.id,
    name: company.name,
    phone: company.phone,
    subdomain: company.subdomain,
    email: company.email,
    bookingRules: company.bookingRules,
    companyAddress: company.companyAddress,
    homepageMainTitle: company.homepageMainTitle,
    homepageSubTitle: company.homepageSubTitle,
    hasPaymentGateway: !!company.stripeGatewayConfig,
    themePaletteId: company.themePaletteId
  };
}
