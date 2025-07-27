import type { ReservationWithVisits } from '@timeslotter/validation-schemas/api/reservation';

import { createReservationTitle } from '@/utils/reservationUtils';

import { SectionWithButton } from './SectionWithButton';

interface ReservationDetailsProps {
  data: ReservationWithVisits;
}

export const ReservationField = ({ data }: ReservationDetailsProps) => {
  return (
    <SectionWithButton
      label={createReservationTitle(data)}
      buttonProps={{
        href: `/admin/reservations/${data.name}`,
        content: 'Manage'
      }}
    />
  );
};
