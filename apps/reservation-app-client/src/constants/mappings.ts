import { PaymentStatus, ReservationStatus } from '@/types/enums';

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

export const paymentStatusMap = new Map([
  [PaymentStatus.PAID, { label: 'Paid', style: 'text-green-500' }],
  [PaymentStatus.NOT_PAID, { label: 'Unpaid', style: 'text-orange-500' }],
  [PaymentStatus.UNKNOWN, { label: 'Unknown', style: '' }]
]);
