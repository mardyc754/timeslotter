import type { AdminUser, User } from '@timeslotter/validation-schemas/api/auth';
import { Address } from '@timeslotter/validation-schemas/forms/orderService';

export function getUserFullName(user: Omit<AdminUser, 'role' | 'company'>) {
  return user.firstName && user.lastName
    ? `${user.firstName} ${user.lastName}`
    : null;
}

export function getUserDisplayName(user: AdminUser) {
  return getUserFullName(user) ?? user.email;
}

export function getUserLabel(user: AdminUser) {
  return getUserFullName(user) ?? user.email;
}

export const isAuthenticated = (user: User | undefined): user is AdminUser => {
  return !!user && 'id' in user;
};

export const generateAddressAsString = (address: Address) => {
  const { street, houseNumber, postCode } = address;
  return `${street} ${houseNumber}, ${postCode} Kraków`;
};
