import { Service, Unit, Visit, VisitPart } from "./types";

export type AggregatedService = {
  id: Service["id"];
  name: Service["name"];
  unitName: Unit["shortName"];
  duration: Unit["duration"];
  numberOfUnits: VisitPart["numberOfUnits"];
  price: Unit["price"];
};

export function extractServiceDataFromVisits(visits: Visit[]) {
  const services = visits
    .flatMap((visit) => visit.visitParts)
    .map((visitPart) => ({
      numberOfUnits: visitPart.numberOfUnits,
      ...visitPart.service,
    }));

  return services.reduce((acc, service) => {
    const existingService = acc.find((s) => s.id === service.id);

    if (existingService) {
      existingService.duration +=
        (service.unit?.duration ?? 0) * service.numberOfUnits;
      (existingService.price += service.unit?.price ?? 0) *
        service.numberOfUnits;
      existingService.numberOfUnits += service.numberOfUnits;
    } else {
      acc.push({
        id: service.id,
        name: service.name,
        unitName: service.unit?.shortName ?? "",
        duration: (service.unit?.duration ?? 0) * service.numberOfUnits,
        price: (service.unit?.price ?? 0) * service.numberOfUnits,
        numberOfUnits: service.numberOfUnits,
      });
    }

    return acc;
  }, [] as AggregatedService[]);
}

export function calculateTotalPrice(services: AggregatedService[]) {
  return services.reduce((acc, service) => acc + service.price, 0);
}
