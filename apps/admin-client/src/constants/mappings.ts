import { ReservationStatus } from '@/types/enums';

export const changeDataModeData = [
  {
    name: 'Once',
    value: 'once'
  },
  {
    name: 'Permanently',
    value: 'permanently'
  }
];

export const reservationStatusMap = new Map([
  [
    ReservationStatus.TO_BE_CONFIRMED,
    { label: 'To be confirmed', style: 'text-yellow-500' }
  ],
  [ReservationStatus.ACTIVE, { label: 'Active', style: 'text-green-500' }],
  [ReservationStatus.CLOSED, { label: 'Closed', style: '' }],
  [
    ReservationStatus.TO_BE_CANCELLED,
    { label: 'To be cancelled', style: 'text-orange-500' }
  ],
  [
    ReservationStatus.CANCELLED,
    { label: 'Cancelled', style: 'text-stone-500' }
  ],
  [ReservationStatus.UNKNOWN, { label: 'Unknown', style: '' }]
]);

export const employeeReservationStatusMap = new Map([
  [
    ReservationStatus.TO_BE_CONFIRMED,
    { label: 'Needs to confirm', style: 'text-yellow-500' }
  ],
  [ReservationStatus.ACTIVE, { label: 'Accepted', style: 'text-green-500' }],
  [ReservationStatus.CLOSED, { label: 'Closed', style: '' }],
  [
    ReservationStatus.TO_BE_CANCELLED,
    { label: 'Needs to confirm cancelation', style: 'text-orange-500' }
  ],
  [
    ReservationStatus.CANCELLED,
    { label: 'Cancelled', style: 'text-stone-500' }
  ],
  [ReservationStatus.UNKNOWN, { label: 'Unknown', style: '' }]
]);

export const notificationEventType = {
  RESERVATION_CREATED: 'Reservation created',
  RESERVATION_PAID: 'Reservation paid',
  RESERVATION_CONFIRMED: 'Reservation confirmed',
  RESERVATION_CANCELLED: 'Reservation cancelled',
  VISIT_STATUS_CHANGED: 'Visit status changed',
  VISIT_DATA_CHANGED: 'Visit data changed',
  VISIT_PAID: 'Visit paid',
  VISIT_CANCELLED: 'Visit cancelled',
  VISIT_PART_CANCELLED: 'Visit part cancelled'
};

export const smsParameters = {
  reservationCode: 'Reservation Code',
  reservationStatus: 'Reservation Status',
  reservationStartDate: 'Reservation Start Date',
  reservationEndDate: 'Reservation End Date',
  visitStartDate: 'Visit Start Date',
  visitEndDate: 'Visit End Date',
  oldVisitStartDate: 'Old Visit Start Date',
  oldVisitEndDate: 'Old Visit End Date',
  visitStatus: 'Visit Status',
  visitOldStatus: 'Visit Old Status',
  visitNewStatus: 'Visit New Status',
  visitPartStartDate: 'Visit Part Start Date',
  visitPartEndDate: 'Visit Part End Date'
};

export const weekdayNumberToName = new Map<number, string>([
  [0, 'Sunday'],
  [1, 'Monday'],
  [2, 'Tuesday'],
  [3, 'Wednesday'],
  [4, 'Thursday'],
  [5, 'Friday'],
  [6, 'Saturday']
]);

export const themePalette = {
  'Clean State': {
    primary: 'bg-[#6467f2] dark:bg-[#828df8]',
    secondary: 'bg-[#e5e7eb] dark:bg-[#2d3748]',
    background: 'bg-[#f8fafc] dark:bg-[#0f172a]'
  },
  'Modern Minimal': {
    primary: 'bg-[#3c83f6] dark:bg-[#3c83f6]',
    secondary: 'bg-[#3c83f6] dark:bg-[#262626]',
    background: 'bg-[#ffffff] dark:bg-[#171717]'
  },
  'Ocean Breeze': {
    primary: 'bg-[#21c45d] dark:bg-[#36d39a]',
    secondary: 'bg-[#e0f2fe] dark:bg-[#2d3748]',
    background: 'bg-[#f0f8ff] dark:bg-[#0f172a]'
  },
  Tangerine: {
    primary: 'bg-[#e05d38] dark:bg-[#e05d38]',
    secondary: 'bg-[#f3f4f6] dark:bg-[#2a303e]',
    background: 'bg-[#e8ebed] dark:bg-[#1c2433]'
  },
  'Vintage Paper': {
    primary: 'bg-[#a77d52] dark:bg-[#c1a181]',
    secondary: 'bg-[#e2d8c3] dark:bg-[#4a4039]',
    background: 'bg-[#f5f1e6] dark:bg-[#2d2621]'
  }
} as const;

export const reoccurrenceTypeMap = new Map<string, string>([
  ['DAY', 'Day'],
  ['WEEK', 'Week'],
  ['MONTH', 'Month']
]);
