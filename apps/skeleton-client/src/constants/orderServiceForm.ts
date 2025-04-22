export const configureDetailsIndicatorData = [
  {
    name: 'Select service',
    rectangleColorClass: 'bg-cyan-500'
  },
  {
    name: 'Contact details',
    rectangleColorClass: 'bg-slate-200'
  },
  {
    name: 'Payment',
    rectangleColorClass: 'bg-slate-200'
  },
  {
    name: 'Summary',
    rectangleColorClass: 'bg-slate-200'
  }
];

export const contactDetailsIndicatorData = [
  {
    name: 'Select service',
    rectangleColorClass: 'bg-cyan-200'
  },
  {
    name: 'Contact details',
    rectangleColorClass: 'bg-cyan-500'
  },
  {
    name: 'Payment',
    rectangleColorClass: 'bg-slate-200'
  },
  {
    name: 'Summary',
    rectangleColorClass: 'bg-slate-200'
  }
];

export const paymentIndicatorData = [
  {
    name: 'Select service',
    rectangleColorClass: 'bg-cyan-200'
  },
  {
    name: 'Contact details',
    rectangleColorClass: 'bg-cyan-200'
  },
  {
    name: 'Payment',
    rectangleColorClass: 'bg-cyan-500'
  },
  {
    name: 'Summary',
    rectangleColorClass: 'bg-slate-200'
  }
];

export const summaryIndicatorData = [
  {
    name: 'Select service',
    rectangleColorClass: 'bg-cyan-200'
  },
  {
    name: 'Contact details',
    rectangleColorClass: 'bg-cyan-200'
  },
  {
    name: 'Payment',
    rectangleColorClass: 'bg-cyan-200'
  },
  {
    name: 'Summary',
    rectangleColorClass: 'bg-cyan-500'
  }
];

export const initialCleaningDetailsFormData = {
  numberOfUnits: 0,
  includeDetergents: false,
  cleaningFrequency: null,
  startDate: null,
  hourDate: null,
  extraServices: [] as (number | undefined)[]
} as const;
