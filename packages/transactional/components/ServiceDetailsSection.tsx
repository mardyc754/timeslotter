import { Column, Heading, Hr, Row, Section } from "@react-email/components";

type ServiceDetailsSectionProps = {
  hideTotalPrice?: boolean;
};
export const ServiceDetailsSection = ({
  hideTotalPrice = false,
}: ServiceDetailsSectionProps) => {
  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">Service details</Heading>
      <Row className="font-bold">
        <Column className="w-1/2">Service</Column>
        <Column className="w-1/2">Price</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Service 1 x 2 unit</Column>
        <Column className="w-1/2">20 PLN</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Service 2 x 20 unit</Column>
        <Column className="w-1/2">50 PLN</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Service 3 x 40 unit</Column>
        <Column className="w-1/2">100 PLN</Column>
      </Row>
      {!hideTotalPrice && (
        <>
          <Hr className="border-t-8 border-slate-500" />
          <Row className="font-bold">
            <Column className="w-1/2">Total</Column>
            <Column className="w-1/2">170 PLN</Column>
          </Row>
        </>
      )}
    </Section>
  );
};
