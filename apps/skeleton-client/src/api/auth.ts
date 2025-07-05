import axios from 'axios';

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

import { handleFetchingData } from './handleFetchingData';

export const register = async (
  data: Omit<RegistrationData, 'confirmPassword'>
) => {
  return await handleFetchingData({
    path: '/auth/register',
    method: 'post',
    successSchema: registrationSuccess,
    errorSchema: registrationError,
    data
  });
};

export const login = async (data: LoginData) => {
  return await axios.post('/api/login', data, {
    withCredentials: true
  });
};

export const getCurrentUser = async () => {
  return await handleFetchingData({
    path: '/auth/user',
    method: 'get',
    successSchema: userSchema,
    errorSchema: basicError
  });
};

export const logout = async () => {
  return await axios.post(
    '/api/logout',
    {},
    {
      withCredentials: true
    }
  );
};

export const changeCurrentUserData = async (data: ChangeUserData) => {
  return await handleFetchingData({
    path: '/auth/user',
    method: 'put',
    successSchema: userSchema,
    errorSchema: basicError,
    data
  });
};
