'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { frequencyValues } from '@/constants/mappings';
import { service } from '@/constants/queryKeys';

import type { ResponseError } from '@/api/errors/ResponseError';
import { createService } from '@/api/services';

import type { Service } from '@/schemas/api/services';
import {
  type CreateServiceData,
  type CreateServiceError,
  createServiceResolver
} from '@/schemas/forms/admin';

import { useServices } from '@/hooks/adminForms/useServices';

import { Button } from '@/components/atoms/buttons';
import { ErrorLabel, FormCheckbox } from '@/components/atoms/forms';
import { Heading2 } from '@/components/atoms/typography/headings';
import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';
import { Textfield } from '@/components/molecules/form-fields';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';

import { ServicesMultiSelect } from '../form-fields';

export const CreateServiceForm = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { services } = useServices();

  const methods = useForm<CreateServiceData>({
    defaultValues: {
      // secondaryServices: Object.fromEntries(
      //   (services ?? []).map((service) => [`${service.id}`, false])
      // ),
      secondaryServices: {
        primaryServices: (services ?? [])
          .filter((service) => service.isPrimary)
          .map((service) => service.id),
        secondaryServices: (services ?? [])
          .filter((service) => !service.isPrimary)
          .map((service) => service.id)
      },
      frequencies: frequencyValues.map((frequency) => frequency.value)
    },

    resolver: createServiceResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    setError
  } = methods;

  const mutation = useMutation<
    Service,
    ResponseError<CreateServiceError>,
    CreateServiceData
  >({
    mutationFn: createService,
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: service.all
          });
          router.push('/services');
        })(),
        {
          loading: 'Creating service',
          success: 'Service created',
          error: 'Failed to create service'
        }
      );
    },
    onError: (error) => {
      // need to throw an error or at least reject the promise
      if (error.data.affectedField) {
        setError(error.data.affectedField, { message: error.message });
        return;
      }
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
        <div className="grid grid-cols-1 space-y-4">
          <Card className="grid-rows-7 items-start space-y-1 px-4">
            <CardHeader>
              <Heading2>General data</Heading2>
            </CardHeader>
            <CardContent className="max-w-xl">
              <Textfield
                label="Service name"
                name="name"
                placeholder="Service name"
                errorLabel={errors.name?.message}
              />
              <Textfield
                label="Unit name"
                name="unit.fullName"
                placeholder="Unit full name"
                errorLabel={errors.unit?.fullName?.message}
              />
              <Textfield
                label="Unit short name"
                name="unit.shortName"
                placeholder="Unit short name"
                errorLabel={errors.unit?.shortName?.message}
              />
              <Textfield
                label="Price per unit"
                name="unit.price"
                placeholder="Price per unit"
                errorLabel={errors.unit?.price?.message}
              />

              <Textfield
                type="number"
                name="unit.duration"
                label="Duration per unit (in minutes)"
                min={1}
                max={480}
                step={1}
                errorLabel={errors.unit?.duration?.message}
              />

              {/* <Textfield
                name="detergentsCost"
                label="Detergents cost"
                errorLabel={errors.detergentsCost?.message}
              /> */}
              <FormCheckbox name="isPrimary" caption="Is primary service?" />
              <Textfield
                type="number"
                step={1}
                name="minNumberOfUnitsIfPrimary"
                min={1}
                label="Minimum number of units if primary"
                max={500}
                errorLabel={errors.minNumberOfUnitsIfPrimary?.message}
              />
              <Textfield
                label="Minimum required cost if primary"
                name="minCostIfPrimary"
                placeholder="Price per unit"
                errorLabel={errors.minCostIfPrimary?.message}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Heading2>Select extra services</Heading2>
            </CardHeader>
            <CardContent>
              <ServicesMultiSelect
                serviceData={services?.filter((service) => service.unit) ?? []}
                name="secondaryServices"
              />
              <div className="pt-4">
                <p>Available frequencies:</p>
                <MultiSelect
                  {...methods.register(`frequencies`)}
                  options={frequencyValues.map((f) => ({
                    value: f.value,
                    label: f.name
                  }))}
                  onChange={(value) => {
                    methods.setValue(
                      'frequencies',
                      value.map((v) => v.value)
                    );
                  }}
                />
              </div>
              <CardFooter className="py-4">
                {errors.secondaryServices?.root?.message && (
                  <ErrorLabel>
                    {errors.secondaryServices.root?.message}
                  </ErrorLabel>
                )}
              </CardFooter>
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-end py-4">
          <Button className="w-28" type="submit">
            Create
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
