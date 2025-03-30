import { Column, Heading, Hr, Row, Section } from "@react-email/components";
import { VisitPart } from "../utils/types";
import {
  extractDateFromDate,
  extractHoursFromDate,
} from "../utils/reservationUtils";

type VisitDataSectionProps = {
  title: string;
  visitPart: VisitPart;
};

export const VisitPartDataSection = ({
  title,
  visitPart,
}: VisitDataSectionProps) => {
  const visitDate = extractDateFromDate(visitPart.startDate);
  const startHour = extractHoursFromDate(visitPart.startDate);
  const endHour = extractHoursFromDate(visitPart.endDate);

  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">{title}</Heading>
      <Row>
        <Column className="w-1/2">Date</Column>
        <Column className="w-1/2">{visitDate}</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Start hour</Column>
        <Column className="w-1/2">{startHour}</Column>
      </Row>
      <Row>
        <Column className="w-1/2">End hour</Column>
        <Column className="w-1/2">{endHour}</Column>
      </Row>
    </Section>
  );
};
