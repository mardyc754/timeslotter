import { Injectable, NotFoundException } from '@nestjs/common';
import { Company } from '@prisma/client';
import { render } from '@react-email/components';
// import type { Company } from '@prisma/client';
import { createTransport } from 'nodemailer';
import { ReservationCreated } from 'transactional/emails/ReservationCreated';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class EmailConfigService {
  constructor(private prismaService: PrismaService) {}

  async sendEmail(
    to: string,
    subject: string,
    text: string,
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

    const emailHTML = await render(ReservationCreated());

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
        pass: emailServerConfig.authPassword
      }
    });

    transporter.sendMail({
      from: `${companyData.name} <${emailServerConfig.authUser}>`,
      to,
      subject,
      html: emailHTML
    });

    // transporter.close();
  }
}
