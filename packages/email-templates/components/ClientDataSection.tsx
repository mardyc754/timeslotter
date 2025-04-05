import {
  Column,
  Heading,
  Hr,
  Link,
  Row,
  Section,
} from "@react-email/components";
import { Client } from "../utils/types";

type ClientDataSectionProps = {
  clientData: Client;
  reservationData: {
    startDate: string;
    endDate: string;
    frequency: string;
  };
  isPreview: boolean;
};

export const ClientDataSection = ({
  clientData,
  reservationData,
  isPreview,
}: ClientDataSectionProps) => {
  const { firstName, lastName, email, phone } = clientData;
  const { startDate, endDate, frequency } = reservationData;

  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">Client data</Heading>
      <Row>
        {/* <Column>Reservation name</Column>
  <Column>{username}</Column> */}
        <Column className="w-1/2">First name</Column>
        <Column className="w-1/2">{firstName}</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Last name</Column>
        <Column className="w-1/2">{lastName}</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Email</Column>
        <Column className="w-1/2">
          <Link href={!isPreview ? `mailto:${email}` : undefined}>{email}</Link>
        </Column>
      </Row>
      <Row>
        <Column className="w-1/2">Phone</Column>
        <Column className="w-1/2">{phone}</Column>
      </Row>

      <Row>
        <Column className="w-1/2">Reservation start date</Column>
        <Column className="w-1/2">{startDate}</Column>
      </Row>

      <Row>
        <Column className="w-1/2">Reservation end date</Column>
        <Column className="w-1/2">{endDate}</Column>
      </Row>

      <Row>
        <Column className="w-1/2">Visit frequency</Column>
        <Column className="w-1/2">{frequency}</Column>
      </Row>
    </Section>
  );
};
