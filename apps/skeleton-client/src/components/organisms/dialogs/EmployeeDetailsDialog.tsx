import React from 'react';

import { Avatar } from '@/components/atoms/avatars/Avatar';

import { getUserFullName } from '@/utils/userUtils';
import type { getVisitEmployeesWithStatuses } from '@/utils/visitUtils';

import { EmployeeDetailsDialogContent } from '../dialog-contents/EmployeeDetailsDialogContent';
import { DialogTriggerButton } from './DialogTriggerButton';
import type { DialogTriggerButtonProps } from './DialogTriggerButton';

type EmployeeDetailsDialogProps = Omit<
  DialogTriggerButtonProps,
  'buttonLabel' | 'children'
> & {
  employeeData: ReturnType<typeof getVisitEmployeesWithStatuses>[number];
};

export const EmployeeDetailsDialog = ({
  employeeData,
  ...props
}: EmployeeDetailsDialogProps) => {
  return (
    <DialogTriggerButton
      {...props}
      // // if including employee services
      // className="max-h-[80vh] overflow-y-auto sm:max-w-[60vw]"
      className="max-h-[80vh] overflow-y-auto sm:max-w-[50vw]"
      variant="ghost"
      dialogTitle="Employee Details"
      buttonClassName="p-0 hover:bg-transparent hover:text-primary"
      buttonLabel={
        <>
          <Avatar data={employeeData} />
          <span className="cursor-pointer truncate font-semibold">
            {getUserFullName(employeeData) ?? 'Unknown User'}
          </span>
        </>
      }
      actions={[
        {
          children: 'Save changes',
          type: 'submit'
        }
      ]}
    >
      <EmployeeDetailsDialogContent employeeId={employeeData.id} />
    </DialogTriggerButton>
  );
};
