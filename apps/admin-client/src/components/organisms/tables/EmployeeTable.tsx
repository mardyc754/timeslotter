'use client';

import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type {
  Employee,
  EmployeeWithRating
} from '@timeslotter/validation-schemas/api/employee';
import * as React from 'react';

import { useEmployeesWithRating } from '@/hooks/employee/queries';

import { Button } from '@/components/atoms/buttons/Button';

import { StarRatingWithValue } from '../ratings/StarRatingWithValue';
import { DataTable } from './DataTable';

function createEmployeeRows(data: EmployeeWithRating[]) {
  return data.map((employee) => {
    return {
      id: employee.id,
      employeeFullName: `${employee.firstName} ${employee.lastName}`,
      email: employee.email,
      phone: employee.phone ? employee.phone : '---',
      rating: (
        <StarRatingWithValue
          rating={employee.employeeRating.avg}
          numberOfRatings={employee.employeeRating.count}
          size={16}
          className="text-yellow-500"
        />
      ),
      actions: (
        <Button href={`/admin/employees/${employee.id}/change`}>Manage</Button>
      )
    };
  });
}

export const EmployeeTable = () => {
  const columns = ['Id', 'Employee', 'Email', 'Phone', 'Rating', 'Actions'];

  const { employeeList } = useEmployeesWithRating();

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
