import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { CancelReservationButton } from '../dialogs/CancelReservationButton';
import { ListWrapper } from '../wrappers/ListWrapper';

interface ReservationActionsProps {
  data: ReservationWithExtendedVisits;
}

export const ReservationActions = ({ data }: ReservationActionsProps) => {
  return (
    <ListWrapper title="Actions">
      <div className="flex space-x-4 pt-4">
        {/* TODO */}
        {/* <Button>Change reservation general data</Button> */}
        <CancelReservationButton reservationName={data.name} />
      </div>
    </ListWrapper>
  );
};
