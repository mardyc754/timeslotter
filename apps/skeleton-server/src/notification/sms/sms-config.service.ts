import { CompanyService } from '@/company/company.service';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import type { Company } from '@timeslotter/validation-schemas/api/company';
import twilio from 'twilio';

@Injectable()
export class SmsConfigService {
  private readonly logger = new Logger(SmsConfigService.name);

  constructor(private companyService: CompanyService) {}

  async sendSms(sendTo: string, body: string, companyId: Company['id']) {
    const companyData =
      await this.companyService.getFullCompanyDataById(companyId);

    if (!companyData || !companyData.smsGatewayConfig) {
      throw new NotFoundException(
        'SMS gateway config not found for this company'
      );
    }

    const { smsGatewayConfig } = companyData;

    const { accountSid, authToken, from, to } =
      process.env.NODE_ENV === 'production'
        ? {
            from: smsGatewayConfig.from,
            accountSid: smsGatewayConfig.accountSid,
            authToken: smsGatewayConfig.authToken,
            to: sendTo
          }
        : {
            accountSid: process.env.TWILIO_ACCOUNT_SID!,
            authToken: process.env.TWILIO_AUTH_TOKEN!,
            from: process.env.FROM_PHONE_NUMBER!,
            to: process.env.TO_PHONE_NUMBER!
          };

    const client = twilio(accountSid, authToken);

    client.messages
      .create({
        body,
        to, // Text this number
        from // From a valid Twilio number
      })
      .then((message) => {
        this.logger.log('Message sent successfully:', message.body);
      })
      .catch((error) => {
        this.logger.error('Error sending message:', error);
      });
  }
}
