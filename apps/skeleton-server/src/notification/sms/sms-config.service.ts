import { Injectable, NotFoundException } from '@nestjs/common';
import { Company } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';
import twilio from 'twilio';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class SmsConfigService {
  constructor(private prismaService: PrismaService) {}

  async sendSms(sendTo: string, body: string, companyId: Company['id']) {
    const companyData = await this.prismaService.company.findUnique({
      where: { id: companyId },
      include: { smsGatewayConfig: true }
    });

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
            accountSid: decrypt(smsGatewayConfig.accountSid),
            authToken: decrypt(smsGatewayConfig.authToken),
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
        console.log('Message sent successfully:', message.body);
      })
      .catch((error) => {
        console.error('Error sending message:', error);
      });
  }
}
