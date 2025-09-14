export type RadioFieldOption = {
  id: number;
  name: string;
  details?: string;
  endSlot?: () => React.ReactNode;
};

export type SummaryData = Map<string, React.ReactNode>;

export type StepIndicator = {
  name: string;
  rectangleColorClass: string;
  outerTriangleColorClass?: string;
  innerTriangleColorClass?: string;
};

export type AddressData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  street: string;
  houseNumber: string;
  postcode: string;
  city: string;
  extraInfo?: string;
};

export type ChangeDataMode = 'once' | 'permanently';

export type NullableDate = Date | null;
// export type ValidDate = NullableDate | [NullableDate, NullableDate];
export type ValidDate = NullableDate;

export type TimeRange = {
  from: string;
  to: string;
};
