import { Mail, Phone } from 'lucide-react';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';

import { useEmployeeServiceAndRatingDetails } from '@/hooks/employee/queries';

import { Avatar } from '@/components/atoms/avatars/Avatar';
import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import { getUserFullName } from '@/utils/userUtils';

import { Separator } from '@timeslotter/ui/components/ui/separator';

import { EmployeeStarRating } from '../ratings/EmployeeStarRating';

// import { EmployeeServiceTable } from '../tables/EmployeeServiceTable';

type EmployeeDetailsDialogContentProps = {
  employeeId: Employee['id'];
};

export const EmployeeDetailsDialogContent = ({
  employeeId
}: EmployeeDetailsDialogContentProps) => {
  const { data, isLoading } = useEmployeeServiceAndRatingDetails(employeeId);
  return isLoading ? (
    <Spinner />
  ) : (
    <div className="flex w-full flex-col items-start justify-between gap-6 py-8">
      <div className="grid w-full grid-cols-2">
        <div className="flex gap-2">
          {data && <Avatar data={data} />}
          <p className="text-lg">{data ? getUserFullName(data) : ''}</p>
        </div>
        <div className="align-stretch flex flex-col gap-2">
          <p className="flex items-center gap-2">
            <Mail size={16} /> {data?.email}
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} /> {data?.phone}
          </p>
        </div>
      </div>
      <Separator />
      <div className={'flex flex-col gap-4'}>
        <p>Employee Rating:</p>
        <EmployeeStarRating
          employeeId={employeeId}
          numberOfRatings={data?.employeeRating?.count ?? 0}
          rating={data?.employeeRating?.avg ?? 0}
          size={30}
          className="text-yellow-500"
        />
      </div>
      {/* <Separator />
      <div className="flex w-full flex-col gap-4">
        <p>Assigned Services:</p>
        <EmployeeServiceTable data={data?.services ?? []} />
      </div> */}
    </div>
  );
};
