import { Column, Heading, Hr, Row, Section } from "@react-email/components";

type VisitDataSectionProps = {
  title: string;
};

export const VisitDataSection = ({ title }: VisitDataSectionProps) => {
  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">{title}</Heading>
      <Row>
        <Column className="w-1/2">Date</Column>
        <Column className="w-1/2">12.01.2022</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Start hour</Column>
        <Column className="w-1/2">10:00</Column>
      </Row>
      <Row>
        <Column className="w-1/2">End hour</Column>
        <Column className="w-1/2">11:00</Column>
      </Row>
    </Section>
  );
};
