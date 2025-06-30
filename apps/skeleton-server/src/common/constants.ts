import 'dotenv/config';

export const SKELETON_JWT_SECRET =
  process.env.SKELETON_JWT_SECRET || 'some_very_secret_key';

export const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET;

export enum UserRole {
  CLIENT = 'client',
  EMPLOYEE = 'employee'
}

// role provided from the frontend
export enum LoginRole {
  CLIENT = 'client',
  EMPLOYEE = 'employee'
}

export const ADMIN_BACKEND_BASE_URL = `${process.env.ADMIN_BACKEND_BASE_URL}/skeleton`;
