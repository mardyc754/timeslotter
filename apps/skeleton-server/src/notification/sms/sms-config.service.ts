import { Injectable, NotFoundException } from '@nestjs/common';
import { Company } from '@prisma/client';
// import crypto from 'crypto'; // TODO implement encryption for API keys
import twilio from 'twilio';

// import type { Company } from '@prisma/client';
import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class SmsConfigService {
  constructor(private prismaService: PrismaService) {}

  async sendSms(to: string, body: string, companyId: Company['id']) {
    const companyData = await this.prismaService.company.findUnique({
      where: { id: companyId },
      include: { smsGatewayConfig: true }
    });

    if (!companyData || !companyData.smsGatewayConfig) {
      throw new NotFoundException(
        'SMS gateway config not found for this company'
      );
    }

    const accountSid = process.env.TWILIO_ACCOUNT_SID!;
    const authToken = process.env.TWILIO_AUTH_TOKEN!;

    const client = twilio(accountSid, authToken);

    // const hash = crypto.createHash('sha256');
    // hash.update(companyData.smsGatewayConfig.accountSid);

    // const hashedAccountSid = hash.digest('hex');

    // const decryptedAuthToken = crypto
    //   .createDecipheriv(
    //     'aes-256-cbc',
    //     Buffer.from(process.env.ENCRYPTION_KEY!, 'hex'),
    //     Buffer.from(hashedAccountSid, 'hex')
    //   )
    //   .update(companyData.smsGatewayConfig.authToken, 'hex', 'utf8');

    client.messages
      .create({
        body,
        to: process.env.TO_PHONE_NUMBER!, // Text this number
        from: process.env.FROM_PHONE_NUMBER! // From a valid Twilio number
      })
      .then((message) => {
        console.log('Message sent successfully:', message.body);
      })
      .catch((error) => {
        console.error('Error sending message:', error);
      });
  }
}
