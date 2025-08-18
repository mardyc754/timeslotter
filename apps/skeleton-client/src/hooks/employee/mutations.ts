import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { employee } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { rateEmployee } from '@/api/employee';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';

import { useAuth } from '@/hooks/auth/useAuth';

export const useEmployeeRatingMutation = (employeeId: Employee['id']) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();

  const mutation = useMutation({
    mutationFn: (rating: number) =>
      clientRequestHandler().handle(
        rateEmployee(employeeId, { rating, clientId: currentUser?.id })
      ),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: employee.find(employeeId)
      });
    }
  });

  const rateEmployeeFn = (rating: number) =>
    toast.promise(mutation.mutateAsync(rating), {
      loading: 'Rating employee...',
      success: 'Employee rated successfully',
      error: 'Failed to rate employee'
    });

  return {
    rateEmployee: rateEmployeeFn,
    error: mutation.error
  };
};
