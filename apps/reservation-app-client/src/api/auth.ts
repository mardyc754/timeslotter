import {
  loginError,
  loginSuccess,
  registrationError,
  registrationSuccess,
  userSchema
} from '@timeslotter/validation-schemas/api/auth';
import { basicError } from '@timeslotter/validation-schemas/common';
import type {
  LoginData,
  ReservationAppRegistrationData
} from '@timeslotter/validation-schemas/forms/auth';
import type { ChangeUserData } from '@timeslotter/validation-schemas/forms/auth';

import { RequestMethod } from './core/constants';

export const register = (
  data: Omit<ReservationAppRegistrationData, 'confirmPassword'>
) => {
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

export const googleRedirect = () => {
  return {
    path: '/auth/login/google',
    method: RequestMethod.GET
  };
};

export const getCurrentUser = () => {
  return {
    path: '/auth/user',
    method: RequestMethod.GET,
    successSchema: userSchema,
    errorSchema: basicError
  };
};

// similar to login, logout path is handled by proxy (app/api/logout/route.ts)
// that's why it is different from the other paths in this file
export const logoutCSR = () => {
  return {
    path: '/logout',
    method: RequestMethod.POST
    // successSchema: logoutSuccess,
    // errorSchema: basicError
  };
};

export const logout = () => {
  return {
    path: '/auth/logout',
    method: RequestMethod.POST
    // successSchema: logoutSuccess,
    // errorSchema: basicError
  };
};

export const changeCurrentUserData = (data: ChangeUserData) => {
  return {
    path: '/auth/user',
    method: RequestMethod.PUT,
    successSchema: userSchema,
    errorSchema: basicError,
    data
  };
};
