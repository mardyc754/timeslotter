import { dayjs } from '@timeslotter/date-utils/dayjs';
import { dayjsLocalizer } from 'react-big-calendar';

export const localizer = dayjsLocalizer(dayjs);

// dayjs.locale('pl');

// for update locale options see:
// https://day.js.org/docs/en/customization/customization
// dayjs.updateLocale('en', {
//   weekStart: 1,
//   formats: {
//     // abbreviated format options allowing localization
//     LTS: 'HH:mm:ss',
//     LT: 'HH:mm',
//     // L: 'MM/DD/YYYY',
//     L: 'DD.MM.YYYY',
//     LL: 'MMMM D, YYYY',
//     LLL: 'MMMM D, YYYY HH:mm',
//     LLLL: 'dddd, MMMM D, YYYY HH:mm',
//     // lowercase/short, optional formats for localization
//     l: 'D/M/YYYY',
//     ll: 'D MMM, YYYY',
//     lll: 'D MMM, YYYY HH:mm',
//     llll: 'ddd, MMM D, YYYY HH:mm'
//   }
// });

export { dayjs };
