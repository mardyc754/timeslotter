import { DotsHorizontalIcon } from '@radix-ui/react-icons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@timeslotter/ui/components/ui/dropdown-menu';

import { Button } from '@/components/atoms/buttons/Button';

interface TableRowDropdownProps {
  children: React.ReactNode;
}

export const TableRowDropdown = ({ children }: TableRowDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <DotsHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">{children}</DropdownMenuContent>
    </DropdownMenu>
  );
};
