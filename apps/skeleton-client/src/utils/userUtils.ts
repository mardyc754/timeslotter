import type {
  AuthenticatedUser,
  ClientUser,
  EmployeeUser,
  User
} from '@timeslotter/validation-schemas/api/auth';
import type { Address } from '@timeslotter/validation-schemas/forms/orderService';

import { UserRole } from '@/types/enums';

export function getUserFullName(
  user: Omit<AuthenticatedUser, 'role' | 'oauthId' | 'authType'>
) {
  return user.firstName && user.lastName
    ? `${user.firstName} ${user.lastName}`
    : null;
}

export function getUserDisplayName(user: AuthenticatedUser) {
  return getUserFullName(user) ?? user.email;
}

export function getUserLabel(user: AuthenticatedUser) {
  return getUserFullName(user) ?? user.email;
}

export const isClientUser = (user: User | undefined): user is ClientUser => {
  return !!user && 'role' in user && user.role === UserRole.CLIENT;
};

export const isEmployeeUser = (
  user: User | undefined
): user is EmployeeUser => {
  return !!user && 'role' in user && user.role === UserRole.EMPLOYEE;
};

export const isAuthenticated = (
  user: User | undefined
): user is AuthenticatedUser => {
  return !!user && 'role' in user;
};

export const generateAddressAsString = (address: Address) => {
  const { street, houseNumber, postCode } = address;
  return `${street} ${houseNumber}, ${postCode} Kraków`;
};
