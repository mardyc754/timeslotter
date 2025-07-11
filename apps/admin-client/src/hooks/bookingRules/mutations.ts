import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeBookingRules } from '@/api/company';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';

import { Company } from '@/schemas/api/company';
import type { BackendBasicErrorData } from '@/schemas/common';
import {
  type ChangeBookingRules,
  changeBookingRulesResolver
} from '@/schemas/forms/bookingRules';

type UseChangeBookingRulesProps = {
  companyData: Company;
  onSuccess?: () => void;
};

export const useChangeBookingRules = ({
  companyData
}: UseChangeBookingRulesProps) => {
  const queryClient = useQueryClient();
  const { bookingRules } = companyData;

  const methods = useForm<ChangeBookingRules>({
    defaultValues: {
      availableSlotOffset: bookingRules?.availableSlotOffset,
      workingFrom: bookingRules?.workingFrom,
      workingTo: bookingRules?.workingTo,
      hoursWithoutFreeCancellation: bookingRules?.hoursWithoutFreeCancellation,
      percentageToPayOnCancellation:
        bookingRules?.percentageToPayOnCancellation,
      addressRequired: bookingRules?.addressRequired ?? false,
      maximumBookingDaysAhead: bookingRules?.maximumBookingDaysAhead
    },
    resolver: changeBookingRulesResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    Company,
    ResponseError<BackendBasicErrorData>,
    ChangeBookingRules
  >({
    mutationFn: (data: ChangeBookingRules) =>
      clientRequestHandler().handle(changeBookingRules(companyData.id, data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
        })(),
        {
          loading: 'Changing booking rules...',
          success: 'Booking rules changed successfully',
          error: 'Failed to change booking rules'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();

    mutation.mutate(formData);
  });

  return {
    methods,
    errors,
    onSubmit
  };
};
