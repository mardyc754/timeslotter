import 'dotenv/config';

export const ADMIN_JWT_SECRET =
  process.env.ADMIN_JWT_SECRET || 'some_very_secret_key';

export enum UserRole {
  CLIENT = 'client',
  EMPLOYEE = 'employee',
  ADMIN = 'admin'
}

// role provided from the frontend
export enum LoginRole {
  CLIENT = 'client',
  EMPLOYEE = 'employee'
}

export const NotificationType = {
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

export const RESERVATION_APP_BACKEND_BASE_URL = `${process.env.RESERVATION_APP_BACKEND_URL}/admin`;
