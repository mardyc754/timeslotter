import {
  type Employee,
  type Frequency,
  type Service,
  ServiceExtraRequirement,
  type Unit
} from '@prisma/client';
import { omit } from 'lodash';

export type ServiceWithUnitAndExtraRequirements = Service & {
  unit: Unit | null;
  secondaryServices?: ServiceWithUnitAndExtraRequirements[];
  primaryServices?: ServiceWithUnitAndExtraRequirements[];
  employees?: Array<{ employee: Omit<Employee, 'password'> }>;
  frequencies?: Omit<Frequency, 'id'>[];
  serviceExtraRequirements?: ServiceExtraRequirement[];
};

function getSimplifiedServiceData(data: ServiceWithUnitAndExtraRequirements) {
  const { id, name, unit, isPrimary, stripeProductId } = data;

  return {
    id,
    name,
    unit: unit ? omit(unit, ['id']) : null,
    isPrimary,
    stripeProductId
  };
}

export function getResponseServiceData(
  data: ServiceWithUnitAndExtraRequirements
) {
  const { isPrimary, secondaryServices, primaryServices, employees, ...rest } =
    data;
  return {
    ...getSimplifiedServiceData(data),
    ...rest,
    isPrimary,
    secondaryServices: secondaryServices?.map((service) =>
      getSimplifiedServiceData(service)
    ),
    primaryServices: primaryServices?.map((service) =>
      getSimplifiedServiceData(service)
    ),
    employees: employees?.flatMap(({ employee }) => employee)
  };
}
