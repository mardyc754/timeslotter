import { Service, Visit } from "./types";

export type AggregatedService = {
  id: Service["id"];
  name: Service["name"];
  unitName: Service["unit"]["shortName"];
  duration: Service["unit"]["duration"];
  price: Service["unit"]["price"];
};

export function extractServiceDataFromVisits(visits: Visit[]) {
  const services = visits
    .flatMap((visit) => visit.visitParts)
    .map((visitPart) => visitPart.service);

  return services.reduce((acc, service) => {
    const existingService = acc.find((s) => s.id === service.id);

    if (existingService) {
      existingService.duration += service.unit.duration;
      existingService.price += service.unit.price;
    } else {
      acc.push({
        id: service.id,
        name: service.name,
        unitName: service.unit.shortName,
        duration: service.unit.duration,
        price: service.unit.price,
      });
    }

    return acc;
  }, [] as AggregatedService[]);
}

export function calculateTotalPrice(services: AggregatedService[]) {
  return services.reduce((acc, service) => acc + service.price, 0);
}
