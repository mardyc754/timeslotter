import { useMutation, useQueryClient } from '@tanstack/react-query';
import { weekdayOptions } from '@timeslotter/date-utils/constants';
import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  type ChangeBookingRules,
  changeBookingRulesResolver
} from '@timeslotter/validation-schemas/forms/bookingRules';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeBookingRules } from '@/api/company';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';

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
      minGapBetweenVisits: bookingRules?.minGapBetweenVisits ?? 0,
      workingFrom: bookingRules?.workingFrom,
      workingTo: bookingRules?.workingTo,
      hoursWithoutFreeCancellation: bookingRules?.hoursWithoutFreeCancellation,
      percentageToPayOnCancellation:
        bookingRules?.percentageToPayOnCancellation,
      addressRequired: bookingRules?.addressRequired ?? false,
      maximumBookingDaysAhead: bookingRules?.maximumBookingDaysAhead,
      freeWeekdays: weekdayOptions.filter((weekday) =>
        bookingRules?.freeWeekdays?.includes(weekday.value)
      )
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
