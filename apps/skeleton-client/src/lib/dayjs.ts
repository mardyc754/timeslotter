import { dayjsLocalizer } from 'react-big-calendar';

import { dayjs } from '@timeslotter/date-utils/dayjs';

// Note that the dayjsLocalizer extends Day.js with the following plugins:
// - IsBetween
// - IsSameOrAfter
// - IsSameOrBefore
// - LocaleData
// - LocalizedFormat
// - MinMax
// - UTC
export const localizer = dayjsLocalizer(dayjs);

export { dayjs };
