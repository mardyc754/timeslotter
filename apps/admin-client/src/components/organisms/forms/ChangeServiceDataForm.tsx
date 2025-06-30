'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { register } from 'module';
import { useRouter } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { frequencyValues } from '@/constants/mappings';
import { service } from '@/constants/queryKeys';

import type { ResponseError } from '@/api/errors/ResponseError';
import { changeServiceData } from '@/api/services';

import type { Service } from '@/schemas/api/services';
import {
  type ChangeServiceData,
  type CreateServiceError,
  changeServiceDataResolver
} from '@/schemas/forms/admin';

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

type ChangeServiceDataFormProps = {
  data: Service;
  allServices: Service[];
};

export const ChangeServiceDataForm = ({
  data,
  allServices: services
}: ChangeServiceDataFormProps) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const methods = useForm<ChangeServiceData>({
    defaultValues: {
      name: data.name,
      isPrimary: data.isPrimary,
      // detergentsCost: `${data.detergentsCost ?? 0}`,
      unit: {
        fullName: data.unit?.fullName ?? '',
        shortName: data.unit?.shortName ?? '',
        price: `${data.unit?.price ?? 0}`,
        duration: data.unit?.duration ?? 0
      },

      secondaryServices: {
        primaryServices: data.primaryServices
          .filter((service) => service.isPrimary)
          .map((service) => service.id),
        secondaryServices: data.secondaryServices
          .filter((service) => !service.isPrimary)
          .map((service) => service.id)
      },
      frequencies: frequencyValues.map((frequency) => frequency.value)
    },
    resolver: changeServiceDataResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    setError,
    watch
  } = methods;

  const mutation = useMutation<
    Service,
    ResponseError<CreateServiceError>,
    ChangeServiceData
  >({
    mutationFn: () => changeServiceData(data.id, methods.getValues()),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: service.all
          });
          router.push('/services');
        })(),
        {
          loading: 'Changing service data...',
          success: 'Service data changed successfully',
          error: 'Failed to change service data'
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
        <div className="grid grid-cols-1 space-y-4 pt-12">
          <Card className="grid-rows-7 items-start space-y-1 px-4">
            <CardHeader>
              <Heading2>General data</Heading2>
            </CardHeader>
            <CardContent className="max-w-sm">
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
                step={1}
                name="unit.duration"
                min={1}
                label="Duration per unit (in minutes)"
                max={480}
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

                {/* // <FormCheckbox
                  //   key={`frequencyCheckbox-${frequency.value}`}
                  //   name={`frequencies.${frequency.value}`}
                  //   caption={frequency.name}
                  // /> */}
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
            Change
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
