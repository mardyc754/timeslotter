import { useQuery } from '@tanstack/react-query';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getHolidayDates } from '@/api/dates';

export function useHolidays(year: number, enabled = true) {
  const { data: holidays } = useQuery({
    queryKey: ['holidays', year],
    queryFn: () => clientRequestHandler().handle(getHolidayDates(year)),
    enabled
  });

  return { holidays };
}
