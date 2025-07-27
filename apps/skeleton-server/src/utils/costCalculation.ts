import type { VisitPart } from '@prisma/client';
import { ReservationService } from '@timeslotter/validation-schemas/forms/orderService';

type VisitPartCalculationData = Pick<VisitPart, 'numberOfUnits' | 'serviceId'>;

type UnitCalculationData = { price: number; duration: number };

export const calculateVisitPartCostAndDuration = (
  visitPart: VisitPartCalculationData,
  unit: UnitCalculationData | null
) => {
  if (!unit) {
    return { totalCost: 0, durationInMinutes: 0 };
  }

  const { numberOfUnits } = visitPart;

  return {
    totalCost: numberOfUnits * unit.price,
    durationInMinutes: numberOfUnits * unit.duration
  };
};

export const calculateVisitCostAndDuration = (
  visitParts: VisitPartCalculationData[],
  services: ReservationService[]
  // detergentsCost: number,
) => {
  const { totalCost, durationInMinutes } = visitParts.reduce(
    (acc, visitPart) => {
      const visitPartService = services.find(
        (service) => service.serviceId === visitPart.serviceId
      );

      if (!visitPartService?.unit) {
        return { totalCost: 0, durationInMinutes: 0 };
      }

      const unit = visitPartService.unit;
      const { totalCost: cost, durationInMinutes: duration } =
        calculateVisitPartCostAndDuration(visitPart, unit);

      return {
        totalCost: acc.totalCost + cost,
        durationInMinutes: acc.durationInMinutes + duration
      };
    },
    { totalCost: 0, durationInMinutes: 0 }
  );
  return {
    totalCost: totalCost, //+ detergentsCost,
    durationInMinutes
  };
};
