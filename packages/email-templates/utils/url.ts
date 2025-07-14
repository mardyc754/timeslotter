const BASE_URL = process.env.FRONTEND_BASE_URL || "http://localhost:3000";

export const URLPath = {
  base: BASE_URL,
  checkReservation: () => `${URLPath.base}/check-reservation` as const,
  signUp: () => `${URLPath.base}/sign-up` as const,
  signIn: () => `${URLPath.base}/sign-in` as const,
};
