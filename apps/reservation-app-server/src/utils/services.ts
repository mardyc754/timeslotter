import {
  type Employee,
  type Frequency,
  type Service,
  ServiceExtraRequirement,
  ServiceExtraRequirementPrice,
  ServicePrice,
  type Unit
} from '@timeslotter/db-reservation-app';
import { omit } from 'lodash';

export type ServiceWithUnitAndExtraRequirements = Service & {
  unit: Unit | null;
  servicePrices?: ServicePrice[];
  secondaryServices?: ServiceWithUnitAndExtraRequirements[];
  primaryServices?: ServiceWithUnitAndExtraRequirements[];
  employees?: Array<{ employee: Omit<Employee, 'password'> }>;
  frequencies?: Omit<Frequency, 'id'>[];
  serviceExtraRequirements?: ServiceExtraRequirementWithPrices[];
};

export type ServiceExtraRequirementWithPrices = ServiceExtraRequirement & {
  serviceExtraRequirementPrices: ServiceExtraRequirementPrice[];
};

export function simplifyServiceExtraRequirement(
  requirement: ServiceExtraRequirementWithPrices
) {
  const { serviceExtraRequirementPrices, ...rest } = requirement;
  serviceExtraRequirementPrices.sort((a, b) => b.version - a.version);

  return {
    ...rest,
    defaultPriceId:
      serviceExtraRequirementPrices.length > 0
        ? serviceExtraRequirementPrices[0]?.id
        : null
  };
}

export function getDefaultServicePriceId(service: {
  servicePrices?: Array<Pick<ServicePrice, 'id' | 'version'>>;
}) {
  if (service.servicePrices && service.servicePrices.length > 0) {
    service.servicePrices.sort((a, b) => b.version - a.version);
    return service.servicePrices[0]?.id ?? null; // service price with the highest version
  }
  return null;
}

export function getDefaultServiceExtraRequirementPriceId(service: {
  serviceExtraRequirementPrices?: Array<Pick<ServicePrice, 'id' | 'version'>>;
}) {
  if (
    service.serviceExtraRequirementPrices &&
    service.serviceExtraRequirementPrices.length > 0
  ) {
    service.serviceExtraRequirementPrices.sort((a, b) => b.version - a.version);
    return service.serviceExtraRequirementPrices[0]?.id ?? null; // service extra requirement price with the highest version
  }
  return null;
}

export function getDefaultServiceStripeData(service: {
  servicePrices?: Array<
    Pick<ServicePrice, 'stripeProductId' | 'stripePriceId' | 'version'>
  >;
}) {
  if (service.servicePrices && service.servicePrices.length > 0) {
    service.servicePrices.sort((a, b) => b.version - a.version);
    return {
      stripeProductId: service.servicePrices[0]?.stripeProductId ?? null,
      stripePriceId: service.servicePrices[0]?.stripePriceId ?? null
    };
  }
  return null;
}

export function getDefaultServiceExtraRequirementStripeData(service: {
  serviceExtraRequirementPrices?: Array<
    Pick<ServicePrice, 'stripeProductId' | 'stripePriceId' | 'version'>
  >;
}) {
  if (
    service.serviceExtraRequirementPrices &&
    service.serviceExtraRequirementPrices.length > 0
  ) {
    service.serviceExtraRequirementPrices.sort((a, b) => b.version - a.version);
    return {
      stripeProductId:
        service.serviceExtraRequirementPrices[0]?.stripeProductId ?? null,
      stripePriceId:
        service.serviceExtraRequirementPrices[0]?.stripePriceId ?? null
    };
  }
  return null;
}

function getSimplifiedServiceData(data: ServiceWithUnitAndExtraRequirements) {
  const {
    id,
    name,
    unit,
    isPrimary,
    serviceExtraRequirements,
    orderedInUnits
  } = data;

  return {
    id,
    name,
    orderedInUnits,
    unit: unit ? omit(unit, ['id']) : null,
    isPrimary,
    defaultPriceId: getDefaultServicePriceId(data),
    serviceExtraRequirements: serviceExtraRequirements?.map((requirement) =>
      simplifyServiceExtraRequirement(requirement)
    )
  };
}

export function getResponseServiceData(
  data: ServiceWithUnitAndExtraRequirements
) {
  const { isPrimary, secondaryServices, primaryServices, employees, ...rest } =
    data;
  return {
    ...rest,
    ...getSimplifiedServiceData(data),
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
