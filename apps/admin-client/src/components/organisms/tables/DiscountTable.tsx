'use client';

import type { Frequency } from '@timeslotter/validation-schemas/api/frequency';
import { Plus } from 'lucide-react';
import * as React from 'react';

import { useFrequencies } from '@/hooks/frequency/queries';

import { Button } from '@/components/atoms/buttons/Button';

import { DataTable } from './DataTable';

function createDiscountsRows(data: Frequency[]) {
  return data.map((frequency) => {
    const { id, name, discountPercentage, reoccurrenceType } = frequency;
    return {
      id,
      name,
      discountPercentage: discountPercentage
        ? `${discountPercentage}%`
        : 'None',
      actions: (
        <Button disabled={!reoccurrenceType} href={`/admin/discounts/${id}`}>
          Edit
        </Button>
      )
    };
  });
}

export const DiscountsTable = () => {
  const columns = ['Id', 'Name', 'Discount Percentage', 'Actions'];

  const { frequencies } = useFrequencies();

  return (
    <DataTable
      name="discountTable"
      columns={columns}
      rows={createDiscountsRows(frequencies ?? [])}
      leftButtonSlot={
        <Button
          className="flex items-center justify-center space-x-1"
          href="/admin/discounts/create"
        >
          <Plus size={16} />
          <span>Add discount</span>
        </Button>
      }
    />
  );
};
