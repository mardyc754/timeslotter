import { Client, Company } from '@prisma/client';
import { ValueOf } from 'type-fest';

import { NotificationType } from '../common/constants';

export abstract class NotificationEvent {
  readonly name: string;
  readonly companyData: Company;
  clientEmail: Client['email'];

  constructor(
    name: ValueOf<typeof NotificationType>,
    companyData: Company,
    clientEmail: Client['email']
  ) {
    this.name = name;
    this.companyData = companyData;
    this.clientEmail = clientEmail;
  }
}
