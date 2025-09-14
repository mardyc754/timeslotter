'use client';

import { CardFooter } from '@timeslotter/ui/components/ui/card';
import type {
  Service,
  ServiceExtraRequirement
} from '@timeslotter/validation-schemas/api/services';
import { useRouter } from 'next/navigation';

import { useChangeServiceData } from '@/hooks/service/mutations';

import { ErrorLabel } from '@/components/atoms/forms/ErrorLabel';
import { FormCheckbox } from '@/components/atoms/forms/FormCheckbox';
import { MultiSelect } from '@/components/molecules/dropdowns/MultiSelect';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type ChangeServiceDataFormProps = {
  data: Service;
  allServices: Service[];
  allServiceExtraRequirements: ServiceExtraRequirement[];
};

export const ChangeServiceDataForm = ({
  data,
  allServices,
  allServiceExtraRequirements
}: ChangeServiceDataFormProps) => {
  const router = useRouter();

  const { methods, errors, frequencies, onSubmit } = useChangeServiceData({
    data,
    onSuccess: () => {
      router.push('/admin/services');
    }
  });

  return (
    <FormCard
      formId="changeServiceDataForm"
      cardTitle="General data"
      cardContentClassName="lg:grid-cols-1 lg:gap-4"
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
          step={1}
          name="unit.duration"
          min={1}
          label="Duration per unit (in minutes)"
          max={480}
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
      <MultiSelect
        options={
          allServices
            ?.filter((service) => service.unit)
            .map((service) => ({
              value: service.id,
              label: service.name
            })) ?? []
        }
        name="secondaryServices"
        caption="Extra services"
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
        options={allServiceExtraRequirements.map((extraRequirement) => ({
          value: extraRequirement.id,
          label: extraRequirement.name
        }))}
      />

      <CardFooter className="py-4">
        {errors.secondaryServices?.root?.message && (
          <ErrorLabel>{errors.secondaryServices.root?.message}</ErrorLabel>
        )}
      </CardFooter>
    </FormCard>
  );
};
