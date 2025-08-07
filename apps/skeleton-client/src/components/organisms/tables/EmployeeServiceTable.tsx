'use client';

import { Plus } from 'lucide-react';
import * as React from 'react';

import type {
  BasicServiceData,
  Service
} from '@timeslotter/validation-schemas/api/services';

import { useServices } from '@/hooks/adminForms/useServices';
import { useSubdomainBase } from '@/hooks/routes/useSubdomain';

import { Button } from '@/components/atoms/buttons/Button';

import { getLabelForServiceUnit } from '@/utils/serviceUtils';

import { DataTable } from './DataTable';

function createServiceRows(data: Service[], basePath: string) {
  return data.map((service) => {
    const { id, name } = service;
    return {
      id,
      name,
      pricePerUnit: getLabelForServiceUnit(service),
      actions: (
        <Button href={`${basePath}/order-service/${id}`}>Go to service</Button>
      )
    };
  });
}

type EmployeeServiceTableProps = {
  data: BasicServiceData[];
};

export const EmployeeServiceTable = ({ data }: EmployeeServiceTableProps) => {
  const columns = ['Id', 'Name', 'Price/unit', 'Actions'];

  const { basePath } = useSubdomainBase();
  return (
    <DataTable
      name="serviceTable"
      columns={columns}
      rows={createServiceRows(
        (data as Service[]).toSorted((a, b) => a.id - b.id) ?? [],
        basePath
      )}
    />
  );
};
