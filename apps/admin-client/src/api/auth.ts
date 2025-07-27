import {
  adminAppUserSchema,
  adminUserSchema,
  loginError,
  loginSuccess,
  registrationError,
  registrationSuccess
} from '@timeslotter/validation-schemas/api/auth';
import { basicError } from '@timeslotter/validation-schemas/common';
import type {
  LoginData,
  RegistrationData
} from '@timeslotter/validation-schemas/forms/auth';
import type { ChangeUserData } from '@timeslotter/validation-schemas/forms/userProfile';

import { RequestMethod } from './core/constants';

export type RegistrationWithoutConfirmPassword = Omit<
  RegistrationData,
  'confirmPassword'
>;

export const register = (data: RegistrationWithoutConfirmPassword) => {
  return {
    path: '/auth/register',
    method: RequestMethod.POST,
    successSchema: registrationSuccess,
    errorSchema: registrationError,
    data
  };
};

// login path is handled by proxy (app/api/login/route.ts)
// that's why it is different from the other paths in this file
export const loginCSR = (data: LoginData) => {
  return {
    path: '/login',
    method: RequestMethod.POST,
    // successSchema: loginSuccess,
    // errorSchema: loginError,
    data
  };
};

export const login = (data: LoginData) => {
  return {
    path: '/auth/login',
    method: RequestMethod.POST,
    successSchema: loginSuccess,
    errorSchema: loginError,
    data
  };
};

export const getCurrentUser = () => {
  return {
    path: '/auth/user',
    method: RequestMethod.GET,
    successSchema: adminAppUserSchema,
    errorSchema: basicError
  };
};

// export const logout = () => {
//   return {
//     path: '/auth/logout',
//     method: RequestMethod.POST,
//     successSchema: logoutSuccess,
//     errorSchema: basicError
//   };
// };

// similar to login, logout path is handled by proxy (app/api/logout/route.ts)
// that's why it is different from the other paths in this file
export const logout = () => {
  return {
    path: '/logout',
    method: RequestMethod.POST
    // successSchema: logoutSuccess,
    // errorSchema: basicError
  };
};

export const changeCurrentUserData = (data: ChangeUserData) => {
  return {
    path: '/auth/user',
    method: RequestMethod.PUT,
    successSchema: adminUserSchema,
    errorSchema: basicError,
    data
  };
};
