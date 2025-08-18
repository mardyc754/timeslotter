import {
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from '@timeslotter/ui/components/ui/dropdown-menu';

import { TableRowDropdown } from './TableRowDropdown';

export const ManageEmployeeDropdown = () => {
  return (
    <TableRowDropdown>
      <DropdownMenuLabel>Actions</DropdownMenuLabel>
      <DropdownMenuItem
      // onClick={() => navigator.clipboard.writeText(payment.id)}
      >
        Set employee as admin
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>Manage employee services</DropdownMenuItem>
      <DropdownMenuItem>Remove employee</DropdownMenuItem>
    </TableRowDropdown>
  );
};
