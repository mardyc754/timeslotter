import {
  Column,
  Heading,
  Hr,
  Link,
  Row,
  Section,
} from "@react-email/components";

export const ClientDataSection = () => {
  return (
    <Section className="pt-8">
      <Hr className="border-t-2 border-gray-300" />
      <Heading as="h3">Client data</Heading>
      <Row>
        {/* <Column>Reservation name</Column>
  <Column>{username}</Column> */}
        <Column className="w-1/2">First name</Column>
        <Column className="w-1/2">John</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Last name</Column>
        <Column className="w-1/2">Doe</Column>
      </Row>

      <Row>
        <Column className="w-1/2">Reservation start date</Column>
        <Column className="w-1/2">2022-01-01</Column>
      </Row>

      <Row>
        <Column className="w-1/2">Reservation end date</Column>
        <Column className="w-1/2">2022-01-02</Column>
      </Row>
      <Row>
        <Column className="w-1/2">Email</Column>
        <Column className="w-1/2">
          test@example.com
          {/* <Link href={`mailto:${invitedByEmail}`}>{invitedByEmail}</Link> */}
        </Column>
      </Row>
      <Row>
        <Column className="w-1/2">Visit frequency</Column>
        <Column className="w-1/2">Every day</Column>
      </Row>
    </Section>
  );
};
