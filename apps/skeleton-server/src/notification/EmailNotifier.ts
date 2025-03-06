import { BadRequestException } from '@nestjs/common';
import type { createTransport } from 'nodemailer';

import { CompanyWithEmailServerConfig } from '@/common/prismaTypes';

import { Notifier } from './Notifier';

export abstract class EmailNotifier extends Notifier {
  protected transporter: ReturnType<typeof createTransport>;
  protected companyData: CompanyWithEmailServerConfig;

  constructor(
    transporter: ReturnType<typeof createTransport>,
    companyData: CompanyWithEmailServerConfig
  ) {
    super();
    this.transporter = transporter;
    this.companyData = companyData;
  }

  sendEmail(to: string, subject: string, text: string) {
    if (!this.companyData.emailServerConfig) {
      throw new BadRequestException(
        'Email server config not found or not configured for requested company'
      );
    }
    return this.transporter.sendMail({
      from: `${this.companyData.name} <${this.companyData.emailServerConfig?.authUser}>`,
      to,
      subject,
      text
    });
  }
}
