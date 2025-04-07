import { Injectable, NotFoundException } from '@nestjs/common';
import { Company } from '@prisma/client';
// import type { Company } from '@prisma/client';
import { createTransport } from 'nodemailer';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class SmsConfigService {
  constructor(private prismaService: PrismaService) {}

  async sendSms(
    from: string,
    to: string,
    body: string,
    companyId: Company['id']
  ) {
    const companyData = await this.prismaService.company.findUnique({
      where: { id: companyId },
      include: { emailServerConfig: true }
    });

    if (!companyData || !companyData.emailServerConfig) {
      throw new NotFoundException(
        'Email server config not found or not configured for requested company'
      );
    }

    // example:
    // const accountSid = 'ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX';
    // const authToken = 'your_auth_token';

    // const client = require('twilio')(accountSid, authToken);

    // client.messages
    //   .create({
    //     body: 'Hello from twilio-node',
    //     to: '+12345678901', // Text your number
    //     from: '+12345678901' // From a valid Twilio number
    //   })
    //   .then((message) => console.log(message.sid));
  }
}
