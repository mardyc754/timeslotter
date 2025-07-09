import { useQuery } from '@tanstack/react-query';

import { visit } from '@/constants/queryKeys';

import { getClientReservations } from '@/api/client';
import { clientAPI } from '@/api/core/clientAPI';

import type { Client } from '@/schemas/api/client';

export const useClientReservations = (userId: Client['id']) => {
  return useQuery({
    queryKey: visit.client(userId),
    queryFn: () => clientAPI().handleRequest(getClientReservations(userId))
  });
};
