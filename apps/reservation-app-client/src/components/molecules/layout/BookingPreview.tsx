import { useState } from 'react';

import { Button } from '@/components/atoms/buttons/Button';
import { ReservationManagementDialog } from '@/components/organisms/dialogs/ReservationManagementDialog';

import type { SingleVisitData } from '@/types/user';

import {
  extractHourStringFromDate,
  getDateAfter
} from '@timeslotter/date-utils';

type BookingPreviewProps = {
  data: SingleVisitData;
};

export const BookingPreview = ({ data }: BookingPreviewProps) => {
  const [open, setOpen] = useState(false);

  const { name, duration, date, id } = data;

  const startHour = extractHourStringFromDate(date);
  const endHour = extractHourStringFromDate(getDateAfter(date, duration, 'h'));

  return (
    <>
      <div className="flex flex-col rounded-xl border-2 border-slate-400 p-8">
        <div className="w-full border-b-2 border-slate-400 text-2xl">
          <p className="flex justify-between py-2 text-2xl">
            {date.toLocaleDateString()}
            <span>{`${startHour} - ${endHour}`}</span>
          </p>
        </div>
        <div className="flex justify-between pt-4">
          <p className="text-lg">{name}</p>
          <Button onClick={() => setOpen(true)}>Manage reservation</Button>
        </div>
      </div>
      <ReservationManagementDialog
        isOpen={open}
        onClose={() => setOpen(false)}
        data={data}
      />
    </>
  );
};
