import 'dotenv/config';

export const JWT_SECRET = process.env.JWT_SECRET || 'some_very_secret_key';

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

export const NotificationTypes = {
  RESERVATION_CREATED: 'Reservation created',
  RESERVATION_CONFIRMED: 'Reservation confirmed',
  RESERVATION_CANCELLED: 'Reservation canceled',
  VISIT_STATUS_CHANGED: 'Visit status change',
  VISIT_DATA_CHANGED: 'Visit data change',
  VISIT_CANCELLED: 'Visit canceled',
  VISIT_PART_CANCELLED: 'Visit part canceled'
};
