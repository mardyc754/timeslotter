'use client';

import { createContext } from 'react';

import type { CompanyWithGateway } from '@timeslotter/validation-schemas/api/company';

type CompanyContextProps = {
  companyData: CompanyWithGateway | null;
};

type CompanyProviderProps = CompanyContextProps & {
  children?: React.ReactNode;
};

export const CompanyContext = createContext<CompanyContextProps>({
  companyData: null
});

export const CompanyProvider = ({
  children,
  companyData
}: CompanyProviderProps) => {
  return (
    <CompanyContext.Provider value={{ companyData }}>
      {children}
    </CompanyContext.Provider>
  );
};
