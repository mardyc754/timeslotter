import type { Service } from '@timeslotter/validation-schemas/api/services';

export const getLabelForServiceUnit = (service: Service) => {
  const { unit } = service;
  return unit ? `${unit.price} PLN/${unit.shortName}` : '---';
};
