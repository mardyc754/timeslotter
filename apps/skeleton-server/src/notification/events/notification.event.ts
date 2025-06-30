import { ValueOf } from 'type-fest';

import { ClientData } from '@/common/prismaTypes';

import { Company } from '@/schemas/company';

import { NotificationType } from '../common/constants';

export abstract class NotificationEvent {
  readonly name: string;
  readonly companyData: Company;
  clientData: ClientData;

  constructor(
    name: ValueOf<typeof NotificationType>,
    companyData: Company,
    clientData: ClientData
  ) {
    this.name = name;
    this.companyData = companyData;
    this.clientData = clientData;
  }
}
