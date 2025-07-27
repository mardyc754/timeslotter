'use client';

import type { Service } from '@timeslotter/validation-schemas/api/services';
import { Plus } from 'lucide-react';
import * as React from 'react';

import { useServices } from '@/hooks/service/queries';

import { Button } from '@/components/atoms/buttons/Button';

import { getLabelForServiceUnit } from '@/utils/serviceUtils';

import { DataTable } from './DataTable';

function createServiceRows(data: Service[]) {
  return data.map((service) => {
    const { id, name, isPrimary } = service;
    return {
      id,
      name,
      pricePerUnit: getLabelForServiceUnit(service),
      isPrimary: isPrimary ? 'Yes' : 'No',

      actions: <Button href={`/admin/services/${id}`}>Edit</Button>
    };
  });
}

export const ServiceTable = () => {
  const columns = ['Id', 'Name', 'Price/unit', 'Is primary', 'Actions'];

  const { services } = useServices();

  return (
    <DataTable
      name="serviceTable"
      columns={columns}
      rows={createServiceRows((services as Service[]) ?? [])}
      leftButtonSlot={
        <Button
          className="flex items-center justify-center space-x-1"
          href="/admin/services/create"
        >
          <Plus size={16} />
          <span>Add service</span>
        </Button>
      }
    />
  );
};
