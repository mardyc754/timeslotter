import { CompanyService } from '@/company/company.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { decrypt } from '@timeslotter/cryptography';
import { createTransport } from 'nodemailer';

import { Company } from '@/schemas/company';

@Injectable()
export class EmailConfigService {
  constructor(private companyService: CompanyService) {}

  async sendEmail(
    to: string,
    subject: string,
    html: string,
    companyId: Company['id']
  ) {
    const companyData = await this.companyService.getCompanyById(companyId);
    if (!companyData || !companyData.emailServerConfig) {
      throw new NotFoundException(
        'Email server config not found or not configured for requested company'
      );
    }

    const { emailServerConfig } = companyData;

    // example config
    // const transporter = createTransport({
    //   host: 'smtp.gmail.com',
    //   // service: 'gmail',
    //   port: 587, // or 465 for secure
    //   secure: process.env.EMAIL_SECURE === 'true',
    //   auth: {
    //     user: process.env.EMAIL_USER,
    //     pass: process.env.EMAIL_PASS
    //   }
    // });
    const transporter = createTransport({
      host: emailServerConfig.host,
      port: emailServerConfig.port,
      secure: emailServerConfig.secure,
      auth: {
        user: emailServerConfig.authUser,
        pass: decrypt(emailServerConfig.authPassword)
      }
    });

    transporter.sendMail({
      from: `${companyData.name} <${emailServerConfig.authUser}>`,
      to,
      subject,
      html
    });

    transporter.close();
  }
}
