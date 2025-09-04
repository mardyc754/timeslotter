'use client';

import { useRouter } from 'next/navigation';

import { useCreateService } from '@/hooks/service/mutations';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

export const CreateServiceForm = () => {
  const router = useRouter();

  const {
    services,
    frequencies,
    servicesExtraRequirements,
    methods,
    errors,
    onSubmit
  } = useCreateService({
    onSuccess: () => {
      router.push('/admin/services');
    }
  });

  return (
    <FormCard
      cardContentClassName="lg:grid-cols-1 lg:gap-4"
      formId="createServiceForm"
      cardTitle="General data"
      methods={methods}
      onSubmit={onSubmit}
    >
      <div>
        <Textfield
          label="Service name"
          name="name"
          placeholder="Service name"
          errorLabel={errors.name?.message}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <FormCheckbox name="isPrimary" caption="Is primary service?" />
          <FormCheckbox name="orderedInUnits" caption="Is ordered in units?" />
        </div>
      </div>
      <div className="grid gap-y-4 lg:grid-cols-2 lg:gap-x-8">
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
      </div>
      <div className="flex flex-col gap-4">
        <MultiSelect
          caption="Extra services"
          options={
            services
              ?.filter((service) => service.unit)
              .map((service) => ({
                value: service.id,
                label: service.name
              })) ?? []
          }
          name="secondaryServices"
        />
        <MultiSelect
          caption="Available frequencies"
          name="frequencies"
          options={frequencies.map((f) => ({
            value: f.id,
            label: f.name
          }))}
        />
        <MultiSelect
          caption="Available extra requirements"
          name="serviceExtraRequirements"
          options={
            servicesExtraRequirements?.map((f) => ({
              value: f.id,
              label: f.name
            })) ?? []
          }
        />
      </div>
      {errors.secondaryServices?.root?.message && (
        <ErrorLabel>{errors.secondaryServices.root?.message}</ErrorLabel>
      )}
    </FormCard>
  );
};
