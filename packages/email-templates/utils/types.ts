export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  companyId: number;
};

export type Client = {
  id: number;
  firstName: string | null;
  lastName: string | null;
  email: string;
  phone: string | null;
  companyId: number;
};

export type Unit = {
  id: number;
  shortName: string;
  fullName: string;
  price: number;
  duration: number;
};

export type Service = {
  id: number;
  name: string;
  unit: Unit | null;
};

export type VisitPart = {
  id: number;
  service: Service;
  // employee: Employee;
  startDate: Date;
  endDate: Date;
  numberOfUnits: number;
};

export type Visit = {
  id: number;
  visitParts: VisitPart[];
};

export type FrequencyValue =
  | "ONCE"
  | "ONCE_A_WEEK"
  | "EVERY_TWO_WEEKS"
  | "ONCE_A_MONTH";

export type Company = {
  id: number;
  name: string;
  phone: string;
  email: string;
  // address: string;
};
