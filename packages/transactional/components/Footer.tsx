import { Hr, Row, Section, Text, Link } from "@react-email/components";

export const Footer = () => {
  return (
    <Section className="mt-4 pb-4">
      <Hr className="border-t-2 border-gray-300" />
      <Row>
        <Text className="font-bold text-lg">Company name</Text>
      </Row>
      <Row>Teststret 123, 00-000 City, Country</Row>
      <Row>Phone: 123 456 789</Row>
      <Row>
        {`Email: `}
        {/* <Link href={`mailto:${invitedByEmail}`}>{invitedByEmail}</Link> */}
        test@example.com
      </Row>
    </Section>
  );
};
