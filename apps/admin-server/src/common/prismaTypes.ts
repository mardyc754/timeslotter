import { Company, Prisma } from '@prisma/admin-client';

export type CompanyWithEmailServerConfig = Company &
  Prisma.CompanyGetPayload<{
    include: { emailServerConfig: true };
  }>;

export type FullCompanyData = Prisma.CompanyGetPayload<{
  include: {
    emailServerConfig: true;
    smsGatewayConfig: true;
    bookingRules: true;
    stripeGatewayConfig: true;
  };
  omit: {
    databaseUrl: true;
  };
}>;
