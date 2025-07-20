'use client';

import { createContext, useContext, useEffect, useState } from 'react';

import { getEnv } from '../env/env';

type EnvContextType = {
  PUBLIC_ADMIN_BACKEND_BASE_URL?: string;
};

export const EnvContext = createContext<EnvContextType>({});
export const EnvProvider = ({
  children
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [env, setEnv] = useState({});
  useEffect(() => {
    getEnv().then((env) => {
      setEnv(env);
    });
  }, []);
  return <EnvContext.Provider value={env}>{children}</EnvContext.Provider>;
};
export const useEnv = () => {
  return useContext(EnvContext);
};
