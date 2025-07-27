'use client';

import type { Client } from '@timeslotter/validation-schemas/api/client';

import { useClientReservations } from '@/hooks/client/useClientReservations';

import { ReservationTable } from './ReservationTable';

interface ClientReservationTableProps {
  clientId: Client['id'];
}

export const ClientReservationTable = ({
  clientId
}: ClientReservationTableProps) => {
  const { data } = useClientReservations(clientId);

  return <ReservationTable data={data ?? []} />;
};
