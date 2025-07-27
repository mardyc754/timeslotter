'use client';

import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { Employee } from '@timeslotter/validation-schemas/api/employee';
import * as React from 'react';

import { useEmployeeListWithVisits } from '@/hooks/employee/queries';

import { Button } from '@/components/atoms/buttons/Button';

import { DataTable } from './DataTable';

function createEmployeeRows(data: Employee[]) {
  return data.map((employee) => {
    return {
      id: employee.id,
      employeeFullName: `${employee.firstName} ${employee.lastName}`,
      email: employee.email,
      phone: employee.phone ? employee.phone : '---',
      // isAdmin: employee.isAdmin ? 'Yes' : 'No',
      isAdmin: 'No',
      actions: (
        <Button href={`/admin/employees/${employee.id}/change`}>Manage</Button>
      )
    };
  });
}

export const EmployeeTable = () => {
  const columns = ['Id', 'Employee', 'Email', 'Phone', 'Is admin', 'Actions'];

  const { employeeList } = useEmployeeListWithVisits();

  return (
    <DataTable
      name="employeeTable"
      columns={columns}
      rows={createEmployeeRows(employeeList ?? [])}
      leftButtonSlot={
        <Button
          className="flex items-center justify-center space-x-1"
          href="/admin/employees/create"
        >
          <FontAwesomeIcon icon={faPlus} />
          <span>Add employee</span>
        </Button>
      }
    />
  );
};
