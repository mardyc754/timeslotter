import { useQuery } from '@tanstack/react-query';

import { visit } from '@/constants/queryKeys';

import { getClientReservations } from '@/api/client';

import type { Client } from '@/schemas/api/client';

export const useClientReservations = (userId: Client['id']) => {
  return useQuery({
    queryKey: visit.client(userId),
    queryFn: () => getClientReservations(userId)
  });
};
