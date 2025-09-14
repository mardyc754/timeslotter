import type { Address } from '@timeslotter/validation-schemas/api/address';
import type {
  AuthenticatedUser,
  ClientUser,
  EmployeeUser,
  User
} from '@timeslotter/validation-schemas/api/auth';

import { UserRole } from '@/types/enums';

export function getUserFullName(
  user: Pick<AuthenticatedUser, 'firstName' | 'lastName'>
) {
  return user.firstName && user.lastName
    ? `${user.firstName} ${user.lastName}`
    : null;
}

export function getUserInitials(
  user: Pick<AuthenticatedUser, 'firstName' | 'lastName'>
) {
  const firstInitial = user.firstName
    ? user.firstName.charAt(0).toUpperCase()
    : '';
  const lastInitial = user.lastName
    ? user.lastName.charAt(0).toUpperCase()
    : '';
  return `${firstInitial}${lastInitial}`;
}

export function getUserDisplayName(user: AuthenticatedUser) {
  return getUserFullName(user) ?? user.email;
}

export function getUserLabel(user: AuthenticatedUser) {
  return getUserFullName(user) ?? user.email;
}

export const isClientUser = (user: User | undefined): user is ClientUser => {
  return (
    !!user && 'role' in user && (user.role as UserRole) === UserRole.CLIENT
  );
};

export const isEmployeeUser = (
  user: User | undefined
): user is EmployeeUser => {
  return (
    !!user && 'role' in user && (user.role as UserRole) === UserRole.EMPLOYEE
  );
};

export const isAuthenticated = (
  user: User | undefined
): user is AuthenticatedUser => {
  return !!user && 'role' in user;
};

export const generateAddressAsString = (address: Address) => {
  const { street, houseNumber, postCode, city } = address;
  return `${street} ${houseNumber}, ${postCode} ${city}`;
};
