import { Hr, Row, Section, Text, Link } from "@react-email/components";
import { Company } from "../utils/types";

export type FooterProps = {
  companyData: Company;
  isPreview: boolean;
};
export const Footer = ({ companyData, isPreview }: FooterProps) => {
  const { name, phone, email } = companyData;

  return (
    <Section className="mt-4 pb-4">
      <Hr className="border-t-2 border-gray-300" />
      <Row>
        <Text className="font-bold text-lg">{name}</Text>
      </Row>
      {/* TODO: provide valid address */}
      <Row>Teststret 123, 00-000 City, Country</Row>
      <Row>Phone: {phone}</Row>
      <Row>
        {`Email: `}
        <Link href={!isPreview ? `mailto:${email}` : undefined}>{email}</Link>
      </Row>
    </Section>
  );
};
