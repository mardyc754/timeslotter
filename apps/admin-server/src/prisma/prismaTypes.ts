import { Company, CompanyAddress, Prisma } from '@timeslotter/db-admin';

export type CompanyWithEmailServerConfig = Company &
  Prisma.CompanyGetPayload<{
    include: { emailServerConfig: true };
  }>;

export type FullCompanyData = Prisma.CompanyGetPayload<{
  include: {
    emailServerConfig: true;
    smsGatewayConfig: true;
    bookingRules: true;
    companyAddress: true;
    stripeGatewayConfig: true;
  };
  omit: { databaseConfigId: true };
}>;

export type CompanyWithAddress = Omit<Company, 'subdomain' | 'databaseUrl'> & {
  companyAddress: Omit<CompanyAddress, 'id' | 'companyId'>;
};
