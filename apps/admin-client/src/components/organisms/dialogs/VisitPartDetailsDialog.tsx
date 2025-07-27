'use client';

import { DialogPortal, DialogTrigger } from '@radix-ui/react-dialog';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { VisitWithEmployees } from '@timeslotter/validation-schemas/api/reservation';
import toast from 'react-hot-toast';

import { visit, visitPart } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { cancelVisitPart, getVisitPartById } from '@/api/visit';

import { useAuth } from '@/hooks/auth/useAuth';

import { Button } from '@/components/atoms/buttons/Button';
import { Spinner } from '@/components/molecules/status-indicators/Spinner';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle
} from '@/components/ui/dialog';

import { VisitPartDetailsList } from '../lists/VisitPartDetailsList';

type VisitPartDetailsDialogProps = {
  visitId: VisitWithEmployees['id'];
  children: React.ReactNode;
  title: string;
};

export const VisitPartDetailsDialog = ({
  visitId,
  children,
  title
}: VisitPartDetailsDialogProps) => {
  const { currentUser } = useAuth();

  const queryClient = useQueryClient();

  const { data, isLoading, refetch } = useQuery({
    queryKey: visitPart.detail(visitId, { includeEmployee: true }),
    queryFn: () =>
      clientRequestHandler({
        'x-tenant-id': currentUser?.company?.subdomain ?? null
      }).handle(getVisitPartById(visitId)),
    enabled: false
  });

  const cancelVisitPartMutation = useMutation({
    mutationFn: () =>
      clientRequestHandler({
        'x-tenant-id': currentUser?.company?.subdomain ?? null
      }).handle(cancelVisitPart(visitId)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: visit.employee(currentUser!.id)
          });

          await queryClient.invalidateQueries({
            queryKey: visitPart.detail(visitId, { includeEmployee: true })
          });
        })(),
        {
          loading: 'Canceling visit...',
          success: 'Visit cancelled',
          error: 'Failed to cancel visit'
        }
      );
    }
  });
  return (
    <Dialog>
      <DialogTrigger
        onClick={async () => await refetch()}
        className="h-full w-full flex-col"
      >
        {children}
      </DialogTrigger>
      <DialogPortal>
        <DialogContent>
          <DialogTitle>{title}</DialogTitle>
          {!data || isLoading ? (
            <Spinner caption="Loading visit data..." />
          ) : (
            <>
              <VisitPartDetailsList data={data} />
            </>
          )}
          {currentUser?.id === data?.employeeId && (
            <DialogFooter className="flex items-center justify-between space-x-4">
              {/* <Button>Manage</Button> */}
              {/* <Button>Confirm</Button> */}
              <Button
                color="danger"
                onClick={() => {
                  cancelVisitPartMutation.mutate();
                }}
              >
                Cancel visit
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};
