import { QueryClient, dehydrate } from '@tanstack/react-query';

import { prefetchCompanyQuery } from './company';
import { fetchUserQuery, prefetchUserQuery } from './prefetchUserData';

export const fetchCompanyAndUserData = async () => {
  const client = new QueryClient({
    defaultOptions: {
      // queries: {
      //   staleTime: 60000
      // }
    }
  });

  const [userData] = await Promise.all([
    fetchUserQuery(client)
    // fetchCompanyQuery(client)
  ]);

  return {
    dehydratedState: dehydrate(client),
    userData
    // companyData
  };
};

export const prefetchCompanyAndUserData = async () => {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60000
      }
    }
  });

  await Promise.all([prefetchUserQuery(client), prefetchCompanyQuery(client)]);

  return {
    dehydratedState: dehydrate(client)
  };
};
