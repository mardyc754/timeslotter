'use server';

export const getEnv = async () => ({
  PUBLIC_ADMIN_BACKEND_BASE_URL: process.env.NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL
});
