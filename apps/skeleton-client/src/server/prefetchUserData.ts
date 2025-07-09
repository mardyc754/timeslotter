import { QueryClient, dehydrate } from '@tanstack/react-query';

import { user } from '@/constants/queryKeys';

import { getCurrentUser } from '@/api/auth';
import { ssrApi } from '@/api/core/ssrAPI';

import type { User } from '@/schemas/api/auth';

export const prefetchUserQuery = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: user,
    queryFn: async () => {
      const api = await ssrApi();
      const res = await api.handleRequest(getCurrentUser());
      return res;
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
        const api = await ssrApi();
        const res = await api.handleRequest(getCurrentUser());
        return res;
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
