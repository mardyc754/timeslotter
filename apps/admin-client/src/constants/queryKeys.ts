import type { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import type { Visit } from '@timeslotter/validation-schemas/api/reservation';

import type { AllEmployeesQueryOptions } from '@/api/employee';
import type {
  AllServicesQueryOptions,
  ReservationQueryOptions,
  ServiceQueryOptions,
  VisitQueryOptions
} from '@/api/types';

export const user = ['user'];

export const employee = {
  base: ['employee'] as const,
  all: (tenantId: string | null) => [...employee.base, tenantId] as const,
  filters: (tenantId: string | null, filters?: AllEmployeesQueryOptions) =>
    [...employee.all(tenantId), 'filters', { filters }] as const,
  find: (tenantId: string | null, id: number) =>
    [...employee.all(tenantId), { id }] as const,
  findServices: (tenantId: string | null, id: number) =>
    [...employee.find(tenantId, id), 'services'] as const
};

export const reservation = {
  all: ['reservations'] as const,
  find: () => [...reservation.all, 'find'] as const,
  employee: (tenantId: string | null, id: number) =>
    [...reservation.find(), tenantId, 'employee', { id }] as const,
  details: () => [...reservation.all, 'detail'] as const,
  detail: (name: string, options?: ReservationQueryOptions) =>
    [...reservation.details(), name, options] as const
};

export const visit = {
  all: ['visits'] as const,
  find: () => [...visit.all, 'find'] as const,
  lists: () => [...visit.all, 'list'] as const,
  client: (id: number) => [...visit.find(), 'client', { id }] as const,
  employee: (tenantId: string | null, id: number) =>
    [...visit.find(), tenantId, 'employee', id] as const,
  list: (filters: string) => [...visit.lists(), { filters }] as const,
  details: () => [...visit.all, 'detail'] as const,
  detail: (id: number, options?: VisitQueryOptions) =>
    [...visit.details(), id, { options }] as const,
  reservationVisitDetail: (id: number) =>
    [...reservation.details(), ...visit.detail(id)] as const,
  change: (id: Visit['id']) => [...visit.detail(id), 'change'] as const
};

export const visitPart = {
  all: ['visitParts'] as const,
  find: () => [...visit.all, 'find'] as const,
  lists: () => [...visit.all, 'list'] as const,
  client: (id: number) => [...visit.find(), 'client', { id }] as const,
  employee: (id: number) => [...visit.find(), 'employee', id] as const,
  list: (filters: string) => [...visit.lists(), { filters }] as const,
  details: () => [...visit.all, 'detail'] as const,
  detail: (id: number, subdomain: string | null, options?: VisitQueryOptions) =>
    [...visit.details(), subdomain, id, { options }] as const,
  reservationVisitDetail: (id: number) =>
    [...reservation.details(), ...visit.detail(id)] as const,
  change: (id: Visit['id']) => [...visit.detail(id), 'change'] as const
};

export const service = {
  base: ['services'] as const,
  all: (tenantId: string | null) => [...service.base, tenantId] as const,
  filter: (
    tenantId: string | null,
    filters?: ServiceQueryOptions | AllServicesQueryOptions
  ) => [...service.all(tenantId), 'filter', { filters }] as const,
  find: (tenantId: string | null, id: number) =>
    [...service.all(tenantId), 'find', { id }] as const,
  employees: (tenantId: string | null) =>
    [...service.all(tenantId), 'employees'] as const,
  employeesWithFilters: (
    tenantId: string | null,
    filters?: ServiceQueryOptions | AllServicesQueryOptions
  ) => [...service.filter(tenantId, filters), 'employees'] as const,
  singleServiceEmployees: (tenantId: string | null, id: number) =>
    [...service.find(tenantId, id), 'employees'] as const
};

export const frequency = {
  all: ['frequencies'] as const,
  tenant: (id: string | undefined) => [...frequency.all, { id }] as const
};

export const serviceExtraRequirement = {
  all: (tenantId: string | null) =>
    ['serviceExtraRequirements', tenantId] as const,
  filter: (
    tenantId: string | null,
    filters?: ServiceQueryOptions | AllServicesQueryOptions
  ) =>
    [...serviceExtraRequirement.all(tenantId), 'filter', { filters }] as const,
  find: (tenantId: string | null, id: number) =>
    [...serviceExtraRequirement.all(tenantId), 'find', { id }] as const
};

export const company = {
  all: ['companies'] as const,
  find: (id: string | undefined) => [...company.all, { id }] as const
};

export const emailNotificationEvent = {
  all: ['emailNotificationEvents'] as const,
  find: (companyId: number, notificationEventId: NotificationEvent['id']) =>
    [...emailNotificationEvent.all, { companyId, notificationEventId }] as const
};

export const smsNotificationEvent = {
  all: ['smsNotificationEvents'] as const,
  find: (companyId: number, notificationEventId: NotificationEvent['id']) =>
    [...emailNotificationEvent.all, { companyId, notificationEventId }] as const
};

export const notificationEvent = {
  all: ['notificationEvents'] as const
};
