import { Company } from '@prisma/client';
import { ValueOf } from 'type-fest';

import { NotificationType } from '../common/constants';

export abstract class NotificationEvent {
  readonly name: string;
  readonly companyId: Company['id'];

  constructor(
    name: ValueOf<typeof NotificationType>,
    companyId: Company['id']
  ) {
    this.name = name;
    this.companyId = companyId;
  }
}
