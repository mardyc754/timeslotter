'use client';

import type { Frequency } from '@timeslotter/validation-schemas/api/frequency';
import { useRouter } from 'next/navigation';
import type { SetNonNullable } from 'type-fest';

import { reoccurrenceTypeMap } from '@/constants/mappings';

import { useChangeFrequencyData } from '@/hooks/frequency/mutations';

import { Select } from '@/components/molecules/form-fields/Select';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { FormCard } from '../layout/FormCard';

type ChangeFrequencyFormProps = {
  data: SetNonNullable<Frequency, 'reoccurrence' | 'reoccurrenceType'>;
};

export const ChangeFrequencyForm = ({ data }: ChangeFrequencyFormProps) => {
  const router = useRouter();

  const { methods, errors, onSubmit } = useChangeFrequencyData({
    data,
    onSuccess: () => {
      router.push('/admin/discounts');
    }
  });

  return (
    <FormCard
      formId="changeFrequencyForm"
      cardTitle="General data"
      methods={methods}
      onSubmit={onSubmit}
    >
      <Textfield
        label="Name"
        name="name"
        placeholder="Discount period name"
        errorLabel={errors.name?.message}
      />
      <Textfield
        type="number"
        name="discountPercentage"
        label="Discount percentage"
        min={1}
        max={100}
        step={1}
        required
        errorLabel={errors.discountPercentage?.message}
      />
      <Textfield
        type="number"
        name="reoccurrence"
        label="Reoccurrence"
        min={1}
        max={100}
        step={1}
        required
        errorLabel={errors.reoccurrence?.message}
      />
      <Select
        caption="Reoccurrence type"
        name="reoccurrenceType"
        values={Array.from(reoccurrenceTypeMap.entries()).map(
          ([value, label]) => ({
            name: label,
            value
          })
        )}
        errorLabel={errors.reoccurrenceType?.message}
      />
    </FormCard>
  );
};
