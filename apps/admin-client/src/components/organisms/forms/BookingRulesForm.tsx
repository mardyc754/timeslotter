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
import { Card, CardContent } from '@/components/ui/card';

type BookingRulesFormProps = {
  companyData: Company;
};

export const BookingRulesForm = ({ companyData }: BookingRulesFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<ChangeBookingRules>({
    defaultValues: {
      ...companyData.bookingRules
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
      changeBookingRules(companyData.id, data), // TODO: make companyId dynamic
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
          // router.refresh();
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

  console.log('>>> currentFormState', methods.watch());
  console.log('>>> errors', errors);

  return (
    <FormProvider {...methods}>
      <form
        className="flex flex-col"
        onSubmit={handleSubmit((data, e) => {
          // e?.preventDefault();
          console.log(data);
          mutation.mutate(data);
        })}
      >
        <Card className="items-start space-y-1 px-4 py-8">
          <CardContent className="grid max-w-sm grid-rows-3">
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
