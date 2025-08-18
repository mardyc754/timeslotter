export enum Frequency {
  ONCE = "ONCE",
  ONCE_A_WEEK = "ONCE_A_WEEK",
  EVERY_TWO_WEEKS = "EVERY_TWO_WEEKS",
  ONCE_A_MONTH = "ONCE_A_MONTH",
}

export enum ReoccurrenceType {
  DAY = "DAY",
  WEEK = "WEEK",
  MONTH = "MONTH",
}

export enum ReservationStatus {
  TO_BE_CONFIRMED = "TO_BE_CONFIRMED",
  ACTIVE = "ACTIVE",
  CLOSED = "CLOSED",
  TO_BE_CANCELLED = "TO_BE_CANCELLED",
  CANCELLED = "CANCELLED",
  UNKNOWN = "UNKNOWN", // extra status used exclusively by client for handling undefined status
}

export enum PaymentStatus {
  PAID = "PAID",
  NOT_PAID = "NOT_PAID",
}

export enum UserRole {
  CLIENT = "client",
  EMPLOYEE = "employee",
  ADMIN = "admin",
}

export enum AuthType {
  LOCAL = "LOCAL",
  GOOGLE = "GOOGLE",
}
