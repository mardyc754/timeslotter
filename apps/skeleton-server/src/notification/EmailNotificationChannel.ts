import { InternalServerErrorException } from '@nestjs/common';
import { EmailServerConfig } from '@prisma/client';
import { createTransport } from 'nodemailer';
import { OverrideProperties } from 'type-fest';

import { CompanyWithEmailServerConfig } from '@/common/prismaTypes';

import { EmailNotifier } from './EmailNotifier';
import { NotificationChannel } from './NotificationChannel';

export class EmailNotificationChannel extends NotificationChannel {
  private transporter: ReturnType<typeof createTransport>;
  protected override notifiers: EmailNotifier[];

  constructor(
    notifiers: (typeof EmailNotifier)[],
    companyData: OverrideProperties<
      CompanyWithEmailServerConfig,
      // emailServerConfig shouldn't be null here, if it is, it's a bug
      { emailServerConfig: EmailServerConfig }
    >
  ) {
    super();
    const { emailServerConfig } = companyData;

    // this.transporter = createTransport({
    //   host: 'smtp.gmail.com',
    //   // service: 'gmail',
    //   port: 587, // or 465 for secure
    //   secure: process.env.EMAIL_SECURE === 'true',
    //   auth: {
    //     user: process.env.EMAIL_USER,
    //     pass: process.env.EMAIL_PASS
    //   }
    // });

    this.transporter = createTransport({
      host: emailServerConfig.host,
      port: emailServerConfig.port,
      secure: emailServerConfig.secure,
      auth: {
        user: emailServerConfig.authUser,
        pass: emailServerConfig.authPassword
      }
    });

    this.notifiers = (
      notifiers as (new (
        transporter: ReturnType<typeof createTransport>,
        companyData: CompanyWithEmailServerConfig
      ) => EmailNotifier)[]
    ).map((Notifier) => new Notifier(this.transporter, companyData));
  }

  invokeMethodOnNotifiers(methodName: keyof EmailNotifier, ...args: unknown[]) {
    for (const notifier of this.notifiers) {
      const callback = notifier[methodName];
      if (typeof callback === 'function') {
        (callback as (...args: unknown[]) => void)(...args);
      } else {
        throw new InternalServerErrorException(
          `Method ${String(methodName)} does not exist or is not callable.`
        );
      }
    }
  }
}
