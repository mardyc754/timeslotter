import type { Merge, RequireAtLeastOne } from 'type-fest';

import type { EmployeeWorkingHoursOptions } from '@timeslotter/validation-schemas/forms/employee';
import type { ServiceBusyHoursQueryType } from '@timeslotter/validation-schemas/forms/service';

export type AllServicesQueryOptions = RequireAtLeastOne<{
  primaryOnly: boolean;
  includeEmployee: boolean;
}>;

export type ServiceQueryOptions = RequireAtLeastOne<{
  includeSecondaryServices: boolean;
  includePrimaryServices: boolean;
  includefrequencies: boolean;
}>;

export type ReservationQueryOptions = RequireAtLeastOne<{
  includeVisits: boolean;
  includeServices: boolean;
  includeAddress: boolean;
}>;

export type VisitQueryOptions = RequireAtLeastOne<{
  includeEmployee: boolean;
}>;

export type ServiceBusyHoursQueryOptions = Partial<
  Merge<ServiceBusyHoursQueryType, { serviceIds: number[] }>
>;

export type EmployeeBusyHoursQueryOptions = Partial<
  Merge<EmployeeWorkingHoursOptions, { visitIds: number[] }>
>;
