import { QueryClient, dehydrate } from '@tanstack/react-query';
import type { AxiosResponse } from 'axios';
import { headers } from 'next/headers';

import { user } from '@/constants/queryKeys';

import { fetcher } from '@/lib/axios';

import type { User } from '@/schemas/api/auth';

export const prefetchUserQuery = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: user,
    queryFn: async () => {
      const res = await fetcher.get<AxiosResponse<User>>('auth/user', {
        withCredentials: true,
        headers: {
          Cookie: (await headers()).get('cookie'),
          'x-ssr-origin': (await headers()).get('host') ?? '',
          'x-is-ssr': 'true'
        }
      });

      return res.data;
    }
  });
};

export const fetchUserQuery = async (queryClient: QueryClient) => {
  let userData: User | undefined;
  try {
    userData = await queryClient.fetchQuery({
      // eslint-disable-next-line @tanstack/query/exhaustive-deps
      queryKey: user,
      queryFn: async () => {
        const res = await fetcher.get<AxiosResponse<User>>('auth/user', {
          withCredentials: true,
          headers: {
            Cookie: (await headers()).get('cookie'),
            'x-ssr-origin': (await headers()).get('host') ?? '',
            'x-is-ssr': 'true'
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

export const prefetchUserData = async () => {
  const queryClient = new QueryClient();

  await prefetchUserQuery(queryClient);

  return {
    dehydratedState: dehydrate(queryClient)
  };
};

// satisfies GetServerSideProps<{
//   data: Service[];
//   dehydratedState: DehydratedState;
// }
