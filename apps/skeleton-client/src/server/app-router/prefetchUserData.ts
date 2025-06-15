import { QueryClient, dehydrate } from '@tanstack/react-query';
import type { AxiosResponse } from 'axios';
import type { GetServerSidePropsContext } from 'next';
import { headers } from 'next/headers';

import { user } from '@/constants/queryKeys';

import { fetcher } from '@/lib/axios';

import type { User } from '@/schemas/api/auth';

import { fetchCompanyData, fetchCompanyQuery } from '../companyData';

// TODO: remove ctx from parameters when migration to app router will be done
export const prefetchUserQuery = async (
  queryClient: QueryClient,
  ctx?: GetServerSidePropsContext
) => {
  await queryClient.prefetchQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: user,
    queryFn: async () => {
      const res = await fetcher.get<AxiosResponse<User>>('auth/user', {
        withCredentials: true,
        headers: {
          Cookie: ctx ? ctx.req.headers.cookie : (await headers()).get('cookie')
        }
      });

      return res.data;
    }
  });
};

export const fetchUserQuery = async (
  queryClient: QueryClient,
  ctx?: GetServerSidePropsContext
) => {
  let userData: User | undefined;
  try {
    userData = await queryClient.fetchQuery({
      // eslint-disable-next-line @tanstack/query/exhaustive-deps
      queryKey: user,
      queryFn: async () => {
        const res = await fetcher.get<AxiosResponse<User>>('auth/user', {
          withCredentials: true,
          headers: {
            Cookie: ctx
              ? ctx.req.headers.cookie
              : (await headers()).get('cookie')
          }
        });

        return res.data;
      }
    });
  } catch (error) {
    console.error(error);
  }

  return userData;
};

export const prefetchUserData = async (context?: GetServerSidePropsContext) => {
  const queryClient = new QueryClient();

  await prefetchUserQuery(queryClient, context);

  return {
    dehydratedState: dehydrate(queryClient)
  };
};

export const fetchUserData = async (context?: GetServerSidePropsContext) => {
  const queryClient = new QueryClient();

  const userData = await fetchUserQuery(queryClient, context);
  const companyData = await fetchCompanyQuery(queryClient, 1);

  return {
    dehydratedState: dehydrate(queryClient),
    companyData,
    userData
  };
};

export const getServerSideUserData = async () => {
  return {
    ...(await prefetchUserData())
  };
};

// satisfies GetServerSideProps<{
//   data: Service[];
//   dehydratedState: DehydratedState;
// }
