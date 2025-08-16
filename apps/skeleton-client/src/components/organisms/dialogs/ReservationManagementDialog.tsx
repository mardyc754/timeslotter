import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { Button } from '@/components/atoms/buttons/Button';
import { NavigationButton } from '@/components/atoms/buttons/NavigationButton';
import { LabeledTypography } from '@/components/atoms/typography/labeled-text/LabeledTypography';

import type { SingleVisitData } from '@/types/user';

import {
  extractHourStringFromDate,
  getDateAfter
} from '@timeslotter/date-utils';

import { DialogBase } from './DialogBase';

type ReservationManagementDialogProps = {
  isOpen: boolean;
  onClose: VoidFunction;
  data: SingleVisitData;
};

export const ReservationManagementDialog = ({
  isOpen,
  onClose,
  data
}: ReservationManagementDialogProps) => {
  const { name, duration, date, id } = data;

  const { basePath } = useSubdomainBase();
  const startHour = extractHourStringFromDate(date);
  const endHour = extractHourStringFromDate(getDateAfter(date, duration, 'h'));

  return (
    <DialogBase
      title="Reservation Management"
      isOpen={isOpen}
      onClose={onClose}
      buttonRenderer={() => (
        <div className="flex items-center justify-between space-x-6">
          <NavigationButton
            href={`${basePath}/user/reservations/${id}`}
            name="Change reservation details"
          />
          {/* for periodic reservation only */}
          <Button color="danger">Cancel reservation</Button>
        </div>
      )}
    >
      <div className="grow-1 overflow-y-auto">
        <p className="text-2xl font-bold">{name}</p>
        <LabeledTypography
          label="Date"
          contentDistribution="stretch"
          value={`${date.toLocaleDateString()}`}
        />
        <LabeledTypography
          label="Start"
          contentDistribution="stretch"
          value={`${startHour}`}
        />
        <LabeledTypography
          label="End"
          contentDistribution="stretch"
          value={`${endHour}`}
        />
        <LabeledTypography
          label="Duration"
          contentDistribution="stretch"
          value={`${duration} hours`}
        />
      </div>
    </DialogBase>
  );
};
