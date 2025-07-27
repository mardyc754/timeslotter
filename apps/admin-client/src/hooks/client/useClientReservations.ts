import { useQuery } from '@tanstack/react-query';
import type { Client } from '@timeslotter/validation-schemas/api/client';

import { visit } from '@/constants/queryKeys';

import { getClientReservations } from '@/api/client';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';

export const useClientReservations = (userId: Client['id']) => {
  return useQuery({
    queryKey: visit.client(userId),
    queryFn: () => clientRequestHandler().handle(getClientReservations(userId))
  });
};
