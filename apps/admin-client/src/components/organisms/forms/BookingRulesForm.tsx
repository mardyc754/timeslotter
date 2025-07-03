'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeBookingRules } from '@/api/company';
import type { ResponseError } from '@/api/errors/ResponseError';

import { Company } from '@/schemas/api/company';
import type { BackendBasicErrorData } from '@/schemas/common';
import {
  type ChangeBookingRules,
  changeBookingRulesResolver
} from '@/schemas/forms/bookingRules';

import { Button } from '@/components/atoms/buttons';
import { FormCheckbox } from '@/components/atoms/forms';
import { Textfield } from '@/components/molecules/form-fields';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type BookingRulesFormProps = {
  companyData: Company;
};

export const BookingRulesForm = ({ companyData }: BookingRulesFormProps) => {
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
      changeBookingRules(companyData.id, data),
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

  return (
    <FormProvider {...methods}>
      <form
        className="flex flex-col"
        onSubmit={handleSubmit((data, e) => {
          e?.preventDefault();

          mutation.mutate(data);
        })}
      >
        <Card className="items-start space-y-1">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Change Booking Rules
            </CardTitle>
          </CardHeader>
          <CardContent className="grid max-w-xl grid-rows-3">
            <Textfield
              type="number"
              name="availableSlotOffset"
              label="Available slot offset (minutes)"
              min={1}
              max={120}
              step={1}
              required
              errorLabel={errors.availableSlotOffset?.message}
            />
            <Textfield
              type="time"
              name="workingFrom"
              label="Working from"
              required
              errorLabel={errors.workingFrom?.message}
            />
            <Textfield
              type="time"
              name="workingTo"
              label="Working to"
              required
              errorLabel={errors.workingTo?.message}
            />
            <Textfield
              type="number"
              name="hoursWithoutFreeCancellation"
              label="Hours without free cancellation"
              required
              errorLabel={errors.hoursWithoutFreeCancellation?.message}
            />
            <Textfield
              type="number"
              name="percentageToPayOnCancellation"
              label="Percentage to pay on cancellation"
              min={1}
              max={100}
              step={1}
              required
              errorLabel={errors.percentageToPayOnCancellation?.message}
            />
            <Textfield
              type="number"
              name="maximumBookingDaysAhead"
              label="Maximum booking days ahead"
              min={1}
              max={365}
              step={1}
              required
              errorLabel={errors.maximumBookingDaysAhead?.message}
            />
            <FormCheckbox name="addressRequired" caption="Require address" />
          </CardContent>
        </Card>
        <div className="flex justify-end py-4">
          <Button className="w-28" type="submit">
            Save
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
