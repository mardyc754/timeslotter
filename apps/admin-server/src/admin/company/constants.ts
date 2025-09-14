import { BookingRules } from '@timeslotter/db-admin';
import type { FullCompany } from '@timeslotter/validation-schemas/api/company';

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
  freeWeekdays: [0, 6]
} satisfies Omit<BookingRules, 'companyId' | 'id'>;

export const emptyCompany = {
  id: 0,
  name: '',
  phone: '',
  subdomain: '',
  email: '',
  homepageMainTitle: '',
  homepageSubTitle: '',
  bookingRules: null,
  emailServerConfig: null,
  smsGatewayConfig: null,
  stripeGatewayConfig: null,
  companyAddress: null,
  themePaletteId: null
} satisfies FullCompany;
