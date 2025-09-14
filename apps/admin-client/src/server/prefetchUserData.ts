import { QueryClient, dehydrate } from '@tanstack/react-query';
import type { User } from '@timeslotter/validation-schemas/api/auth';
import type { AxiosResponse } from 'axios';
import { headers } from 'next/headers';

import { user } from '@/constants/queryKeys';

import { fetcher } from '@/lib/axios';

// TODO: remove ctx from parameters when migration to app router will be done
export const prefetchUserQuery = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    queryKey: user,
    queryFn: async () => {
      const res = await fetcher.get<AxiosResponse<User>>('auth/user', {
        withCredentials: true,
        headers: {
          Cookie: (await headers()).get('cookie')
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
      queryKey: user,
      queryFn: async () => {
        const res = await fetcher.get<AxiosResponse<User>>('auth/user', {
          withCredentials: true,
          headers: {
            Cookie: (await headers()).get('cookie')
          }
        });

        return res.data;
      }
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
  }

  return {
    dehydratedState: dehydrate(queryClient),
    userData
  };
};

export const prefetchUserData = async () => {
  const queryClient = new QueryClient();

  await prefetchUserQuery(queryClient);

  return {
    dehydratedState: dehydrate(queryClient)
  };
};

export const fetchUserData = async () => {
  const queryClient = new QueryClient();

  const userData = await fetchUserQuery(queryClient);

  return userData;
};

// satisfies GetServerSideProps<{
//   data: Service[];
//   dehydratedState: DehydratedState;
// }
