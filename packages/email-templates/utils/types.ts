export type Status =
  | "TO_BE_CONFIRMED"
  | "ACTIVE"
  | "CLOSED"
  | "TO_BE_CANCELLED"
  | "CANCELLED";

export type PaymentStatus = "NOT_PAID" | "PAID";

export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

export type Client = {
  id: number;
  firstName: string | null;
  lastName: string | null;
  email: string;
  phone: string | null;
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
  status: Status;
  paymentStatus?: PaymentStatus;
  visitParts: VisitPart[];
};

export type Frequency = {
  id: number;
  name: string;
  reoccurrence: number;
  reoccurrenceType: "DAY" | "WEEK" | "MONTH" | null;
  discountPercentage: number;
};
export type Company = {
  id: number;
  name: string;
  phone: string;
  email: string;
  // address: string;
};
