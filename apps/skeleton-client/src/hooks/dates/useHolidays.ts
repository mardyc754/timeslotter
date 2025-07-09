import { useQuery } from '@tanstack/react-query';

import { clientAPI } from '@/api/core/clientAPI';
import { getHolidayDates } from '@/api/dates';

export function useHolidays(year: number, enabled = true) {
  const { data: holidays } = useQuery({
    queryKey: ['holidays', year],
    queryFn: () => clientAPI().handleRequest(getHolidayDates(year)),
    enabled
  });

  return { holidays };
}
