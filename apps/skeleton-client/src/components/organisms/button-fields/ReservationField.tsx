import type { ReservationWithVisits } from '@timeslotter/validation-schemas/api/reservation';

import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { createReservationTitle } from '@/utils/reservationUtils';

import { SectionWithButton } from './SectionWithButton';

interface ReservationDetailsProps {
  data: ReservationWithVisits;
}

export const ReservationField = ({ data }: ReservationDetailsProps) => {
  const { basePath } = useSubdomainBase();

  return (
    <SectionWithButton
      label={createReservationTitle(data)}
      buttonProps={{
        href: `${basePath}/reservations/${data.name}`,
        content: 'Manage'
      }}
    />
  );
};
