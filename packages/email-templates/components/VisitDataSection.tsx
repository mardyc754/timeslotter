import { Column, Heading, Hr, Row, Section } from "@react-email/components";
import { Visit } from "../utils/types";
import {
  extractDateFromDate,
  extractHoursFromDate,
  getPaymentStatusDescription,
  getStatusDescription,
} from "../utils/reservationUtils";

type VisitDataSectionProps = {
  title: string;
  visitData: Visit;
};

export const VisitDataSection = ({
  title,
  visitData,
}: VisitDataSectionProps) => {
  const { visitParts, status, paymentStatus } = visitData;
  const visitDate = extractDateFromDate(visitParts[0]?.startDate);
  const startHour = extractHoursFromDate(visitParts[0]?.startDate);
  const endHour = extractHoursFromDate(visitParts[0]?.endDate);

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
      <Row>
        <Column className="w-1/2">Status</Column>
        <Column className="w-1/2">{getStatusDescription(status)}</Column>
      </Row>
      {paymentStatus && (
        <Row>
          <Column className="w-1/2">Payment status</Column>
          <Column className="w-1/2">
            {getPaymentStatusDescription(paymentStatus)}
          </Column>
        </Row>
      )}
    </Section>
  );
};
