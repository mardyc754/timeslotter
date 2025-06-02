import { Circle, CircleCheck, CircleX } from 'lucide-react';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/shadcn/ui/tooltip';

import { ReservationStatus } from '@/types/enums';

type EmployeeConfirmationIndicatorProps = {
  status: ReservationStatus;
};

const iconIndicatorVariantData = {
  [ReservationStatus.TO_BE_CONFIRMED]: {
    color: 'text-yellow-500',
    icon: Circle,
    tooltip: 'Needs to confirm'
  },
  [ReservationStatus.ACTIVE]: {
    color: 'text-green-500',
    icon: CircleCheck,
    tooltip: 'Active'
  },
  [ReservationStatus.CLOSED]: {
    color: 'text-gray-500',
    icon: Circle,
    tooltip: 'Closed'
  },
  [ReservationStatus.TO_BE_CANCELLED]: {
    color: 'text-orange-500',
    icon: CircleCheck,
    tooltip: 'Needs to confirm cancelation'
  },
  [ReservationStatus.CANCELLED]: {
    color: 'text-stone-500',
    icon: CircleX,
    tooltip: 'Cancelled'
  },
  [ReservationStatus.UNKNOWN]: {
    color: 'text-gray-500',
    icon: Circle,
    tooltip: 'Unknown'
  }
};

export const EmployeeConfirmationIndicator = ({
  status
}: EmployeeConfirmationIndicatorProps) => {
  const { color, icon: Icon } = iconIndicatorVariantData[status] ?? {
    color: 'text-gray-500',
    icon: Circle
  };

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger>
          <Icon className={`h-6 w-6 ${color}`} />
        </TooltipTrigger>
        <TooltipContent>
          {iconIndicatorVariantData[status]?.tooltip || 'Unknown status'}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
