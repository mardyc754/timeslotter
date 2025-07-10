import {
  loginError,
  loginSuccess,
  logoutSuccess,
  registrationError,
  registrationSuccess,
  userSchema
} from '@/schemas/api/auth';
import { basicError } from '@/schemas/common';
import type { LoginData, RegistrationData } from '@/schemas/forms/auth';
import type { ChangeUserData } from '@/schemas/forms/userProfile';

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
    successSchema: userSchema,
    errorSchema: basicError
  };
};

export const logout = () => {
  return {
    path: '/auth/logout',
    method: RequestMethod.POST,
    successSchema: logoutSuccess,
    errorSchema: basicError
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
