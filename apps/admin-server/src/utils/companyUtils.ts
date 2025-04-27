import { decrypt } from '@timeslotter/cryptography';

import { FullCompanyData } from '@/common/prismaTypes';

export function parseCompanyData(company: FullCompanyData | null) {
  if (!company) return null;

  return {
    ...company,
    smsGatewayConfig: company.smsGatewayConfig
      ? {
          ...company.smsGatewayConfig,
          accountSid: decrypt(company.smsGatewayConfig.accountSid),
          authToken: decrypt(company.smsGatewayConfig.authToken)
        }
      : null
  };
}
