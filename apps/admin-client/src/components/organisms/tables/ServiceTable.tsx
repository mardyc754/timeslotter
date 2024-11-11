'use client';

import { Plus } from 'lucide-react';
import * as React from 'react';

import type { Service } from '@/schemas/api/services';

import { useServices } from '@/hooks/adminForms/useServices';

import { Button } from '@/components/atoms/buttons';

import { getLabelForServiceUnit } from '@/utils/serviceUtils';

import { ManageServiceButton } from '../dialogs';
import DataTable from './DataTable';

function createServiceRows(data: Service[]) {
  return data.map((service) => {
    const { id, name, unit, isPrimary } = service;
    return {
      id,
      name,
      pricePerUnit: getLabelForServiceUnit(service),
      isPrimary: isPrimary ? 'Yes' : 'No',
      // actions: unit ? <ManageServiceButton serviceData={service} /> : <></>
      actions: <Button href={`/services/${id}`}>Edit</Button>
    };
  });
}

const ServiceTable = () => {
  const columns = ['Id', 'Name', 'Price/unit', 'Is primary', 'Actions'];

  const { services } = useServices();

  return (
    <DataTable
      name="serviceTable"
      columns={columns}
      rows={createServiceRows(services ?? [])}
      leftButtonSlot={
        <Button
          className="flex items-center justify-center space-x-1"
          href="/services/create"
        >
          <Plus size={16} />
          <span>Add service</span>
        </Button>
      }
    />
  );
};

export default ServiceTable;
