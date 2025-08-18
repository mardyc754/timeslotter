import { cva } from 'class-variance-authority';
import { Circle, CircleCheck, CircleX } from 'lucide-react';

import { cn } from '@/lib/shadcn';

import { ReservationStatus } from '@/types/enums';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@timeslotter/ui/components/ui/tooltip';

type EmployeeConfirmationIndicatorProps = {
  status: ReservationStatus;
};

const iconIndicatorVariantData = {
  [ReservationStatus.TO_BE_CONFIRMED]: {
    icon: Circle,
    tooltip: 'Needs to confirm'
  },
  [ReservationStatus.ACTIVE]: {
    icon: CircleCheck,
    tooltip: 'Active'
  },
  [ReservationStatus.CLOSED]: {
    icon: Circle,
    tooltip: 'Closed'
  },
  [ReservationStatus.TO_BE_CANCELLED]: {
    icon: CircleCheck,
    tooltip: 'Needs to confirm cancelation'
  },
  [ReservationStatus.CANCELLED]: {
    icon: CircleX,
    tooltip: 'Cancelled'
  },
  [ReservationStatus.UNKNOWN]: {
    icon: Circle,
    tooltip: 'Unknown'
  }
};

const statusIndicatorVariants = cva('h-6 w-6', {
  variants: {
    status: {
      [ReservationStatus.TO_BE_CONFIRMED]: 'text-yellow-500',
      [ReservationStatus.ACTIVE]: 'text-green-500',
      [ReservationStatus.CLOSED]: 'text-gray-500',
      [ReservationStatus.TO_BE_CANCELLED]: 'text-orange-500',
      [ReservationStatus.CANCELLED]: 'text-stone-500',
      [ReservationStatus.UNKNOWN]: 'text-gray-500'
    }
  },
  defaultVariants: {
    status: ReservationStatus.UNKNOWN
  }
});

export const EmployeeConfirmationIndicator = ({
  status
}: EmployeeConfirmationIndicatorProps) => {
  const Icon = iconIndicatorVariantData[status].icon;

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger>
          <Icon className={cn(statusIndicatorVariants({ status }))} />
        </TooltipTrigger>
        <TooltipContent>
          {iconIndicatorVariantData[status]?.tooltip || 'Unknown status'}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
