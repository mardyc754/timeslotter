'use client';

import type { ServiceExtraRequirement } from '@timeslotter/validation-schemas/api/services';
import { Plus } from 'lucide-react';
import * as React from 'react';

import { useServiceExtraRequirements } from '@/hooks/service-extra-requirements/queries';

import { Button } from '@/components/atoms/buttons/Button';

import { DataTable } from './DataTable';

function createServiceExtraRequirementsRows(data: ServiceExtraRequirement[]) {
  return data.map((service) => {
    const { id, name, description, price } = service;
    return {
      id,
      name,
      description: description ?? 'No description',
      price: price?.toFixed(2) ?? '--',
      actions: (
        <Button href={`/admin/service-extra-requirements/${id}`}>Edit</Button>
      )
    };
  });
}

export const ServiceExtraRequirementsTable = () => {
  const columns = ['Id', 'Name', 'Description', 'Price', 'Actions'];

  const { servicesExtraRequirements } = useServiceExtraRequirements();

  return (
    <DataTable
      name="serviceExtraRequirementsTable"
      columns={columns}
      rows={createServiceExtraRequirementsRows(servicesExtraRequirements ?? [])}
      leftButtonSlot={
        <Button
          className="flex items-center justify-center space-x-1"
          href="/admin/service-extra-requirements/create"
        >
          <Plus size={16} />
          <span>Add service extra requirement</span>
        </Button>
      }
    />
  );
};
