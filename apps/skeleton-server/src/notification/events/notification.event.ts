import { Client, Company } from '@prisma/client';
import { ValueOf } from 'type-fest';

import { NotificationType } from '../common/constants';

export abstract class NotificationEvent {
  readonly name: string;
  readonly companyId: Company['id'];
  clientEmail: Client['email'];

  constructor(
    name: ValueOf<typeof NotificationType>,
    companyId: Company['id'],
    clientEmail: Client['email']
  ) {
    this.name = name;
    this.companyId = companyId;
    this.clientEmail = clientEmail;
  }
}
