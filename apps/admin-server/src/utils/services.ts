import type {
  ReservationService,
  Service,
  Unit
} from '@timeslotter/db-reservation-app';
import { omit } from 'lodash';

type ReservationServiceNested = ReservationService & {
  service: Service & { unit: Unit | null };
};

export function flattenNestedReservationServices(
  services: ReservationServiceNested[]
) {
  return services.map((service) => ({
    ...omit(service, 'serviceId', 'service'),
    ...service.service
  }));
}
