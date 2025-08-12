import type { BookingRules } from '@timeslotter/validation-schemas/api/company';

export const defaultBookingRules = {
  availableSlotOffset: 30,
  workingFrom: '08:00',
  workingTo: '18:00',
  hoursWithoutFreeCancellation: 24,
  percentageToPayOnCancellation: 50,
  addressRequired: false,
  maximumBookingDaysAhead: 180,
  minGapBetweenVisits: 30,
  changed: false,
  freeWeekdays: []
} satisfies Omit<BookingRules, 'companyId' | 'id'>;
