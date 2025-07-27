import { QueryClient, dehydrate } from '@tanstack/react-query';
import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { reservation } from '@/constants/queryKeys';

import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getReservationByName } from '@/api/reservation';

export const fetchReservationDetails = async (reservationName: string) => {
  const queryClient = new QueryClient();

  if (!reservationName) {
    return {
      dehydratedState: dehydrate(queryClient),
      userData: undefined
    };
  }

  let reservationData: ReservationWithExtendedVisits | undefined;

  try {
    reservationData = await queryClient.fetchQuery({
      // eslint-disable-next-line @tanstack/query/exhaustive-deps
      queryKey: reservation.byName(reservationName),
      queryFn: async () => {
        const requestHandler = await ssrRequestHandler({
          'x-tenant-id': null // This will be set by the server-side context
        });
        const res = await requestHandler.handle(
          getReservationByName(reservationName)
        );

        return res;
      }
    });
  } catch (error) {
    console.error(error);
  }

  return {
    dehydratedState: dehydrate(queryClient),
    reservationData
  };
};
