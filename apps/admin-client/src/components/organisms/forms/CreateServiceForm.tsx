'use client';

import { useRouter } from 'next/navigation';
import { FormProvider } from 'react-hook-form';

import { frequencyValues } from '@/constants/mappings';

import { useCreateService } from '@/hooks/service/mutations';

import { Button } from '@/components/atoms/buttons/Button';
import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';
import { Textfield } from '@/components/molecules/form-fields/Textfield';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';

import { ServicesMultiSelect } from '../form-fields/ServicesMultiSelect';

export const CreateServiceForm = () => {
  const router = useRouter();

  const { services, servicesExtraRequirements, methods, errors, onSubmit } =
    useCreateService({
      onSuccess: () => {
        router.push('/admin/services');
      }
    });

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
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
                allServices={services?.filter((service) => service.unit) ?? []}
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
              <div className="pt-4">
                <p>Available extra requirements:</p>
                <MultiSelect
                  {...methods.register(`serviceExtraRequirements`)}
                  options={
                    servicesExtraRequirements?.map((f) => ({
                      value: f.id,
                      label: f.name
                    })) ?? []
                  }
                  onChange={(value) => {
                    methods.setValue(
                      'serviceExtraRequirements',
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
