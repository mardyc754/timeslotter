'use client';

import { VisitDataContext } from '@/providers/VisitDataProvider';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { visit } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getVisitById } from '@/api/visit';

import type {
  Reservation,
  VisitWithEmployees
} from '@timeslotter/validation-schemas/api/reservation';

import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import { getVisitEmployees } from '@/utils/visitUtils';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from '@timeslotter/ui/components/ui/dialog';

import { VisitActions } from '../button-fields/VisitActions';
import { EmployeeSecondaryList } from '../lists/EmployeeSecondaryList';
import { ExtendedVisitDetailsList } from '../lists/ExtendedVisitDetailsList';
import { VisitDetailsList } from '../lists/VisitDetailsList';

type VisitDetailsDialogProps = {
  visitId: VisitWithEmployees['id'];
  children: React.ReactNode;
  title: string;
  reservationName: string;
  stripeCouponId: Reservation['stripeCouponId'] | null;
};

export const VisitDetailsDialog = ({
  visitId,
  title,
  reservationName,
  children,
  stripeCouponId
}: VisitDetailsDialogProps) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: visit.detail(visitId, { includeEmployee: true }),
    queryFn: () => clientRequestHandler().handle(getVisitById(visitId)),
    enabled: false
  });

  const employees = useMemo(
    () => (data ? getVisitEmployees(data) : []),
    [data]
  );

  return (
    <VisitDataContext.Provider
      value={{
        visitData: data ?? null,
        reservationName,
        services: [], // services here are probably not needed, that's why the array is empty
        stripeCouponId
      }}
    >
      <Dialog>
        <DialogTrigger
          onClick={async () => await refetch()}
          className="h-full w-full flex-col"
        >
          {children}
        </DialogTrigger>
        <DialogPortal>
          <DialogContent className="min-w-[50vw]">
            <DialogTitle>{title}</DialogTitle>
            {!data || isLoading ? (
              <Spinner caption="Loading visit data..." />
            ) : (
              <>
                <div className="pb-4">
                  <ExtendedVisitDetailsList data={data} />
                  <VisitDetailsList data={data} />
                </div>
                {employees.length > 0 && <EmployeeSecondaryList data={data} />}
              </>
            )}
            <DialogFooter className="flex items-center justify-between space-x-4">
              <VisitActions />
            </DialogFooter>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </VisitDataContext.Provider>
  );
};
