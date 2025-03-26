import { Column, Heading, Hr, Row, Section } from "@react-email/components";
import { Service } from "../utils/types";
import { AggregatedService, calculateTotalPrice } from "../utils/serviceUtils";

type ServiceDetailsSectionProps = {
  hideTotalPrice?: boolean;
  services: AggregatedService[];
};

export const ServiceDetailsSection = ({
  hideTotalPrice = false,
  services,
}: ServiceDetailsSectionProps) => {
  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">Service details</Heading>
      <Row className="font-bold">
        <Column className="w-1/2">Service</Column>
        <Column className="w-1/2">Price</Column>
      </Row>
      {services.map((service) => (
        <Row key={`service-${service.id}`}>
          <Column className="w-1/2">
            {service.name} x {service.duration} {service.unitName}
          </Column>
          <Column className="w-1/2">{service.price} PLN</Column>
        </Row>
      ))}
      {!hideTotalPrice && (
        <>
          <Hr className="border-t-8 border-slate-500" />
          <Row className="font-bold">
            <Column className="w-1/2">Total</Column>
            <Column className="w-1/2">
              {calculateTotalPrice(services)} PLN
            </Column>
          </Row>
        </>
      )}
    </Section>
  );
};
