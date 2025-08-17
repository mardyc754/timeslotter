import { cn } from '@/lib/shadcn';

import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { LabeledTypography } from '@/components/atoms/typography/labeled-text/LabeledTypography';

import { getReservationEndDate } from '@/utils/reservationUtils';
import { convertToCamelCase } from '@/utils/stringUtils';
import { generateAddressAsString } from '@/utils/userUtils';

import { displayDateWithHours } from '@timeslotter/date-utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@timeslotter/ui/components/ui/card';

import { ReservationActions } from '../button-fields/ReservationActions';

interface ReservationDetailsCardProps {
  data: ReservationWithExtendedVisits; // TODO: maybe use simplified version of Reservation,
  manageable?: boolean;
  className?: string;
}

export const ReservationGeneralDetailsCard = ({
  data,
  className,
  manageable = false
}: ReservationDetailsCardProps) => {
  const { name, frequency, bookerFirstName, bookerLastName, address } = data;

  const reservationDetailsData = new Map([
    // TODO: add email info and phone number
    ['Booker', `${bookerFirstName} ${bookerLastName}`],
    ['Address', `${address ? generateAddressAsString(address) : '---'}`],
    ['Frequency', `${frequency.name}`],
    ['End date', displayDateWithHours(getReservationEndDate(data))]
  ]);

  if (address === null) {
    reservationDetailsData.delete('Address');
  }

  return (
    <Card className={cn('flex flex-col', className)}>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
      </CardHeader>
      <CardContent>
        {Array.from(reservationDetailsData).map(([key, value]) => (
          <LabeledTypography
            label={key}
            value={value}
            contentDistribution="stretch"
            labelClasses="text-xl"
            valueClasses={cn('text-2xl')}
            key={`ReservationDetails-${convertToCamelCase(key)}`}
          />
        ))}
        {manageable && data?.extraInfo && (
          <div className="pt-4">
            <p className="text-2xl font-semibold">Extra info</p>
            <p>{data.extraInfo}</p>
          </div>
        )}
        {manageable && <ReservationActions data={data} />}
      </CardContent>
    </Card>
  );
};
