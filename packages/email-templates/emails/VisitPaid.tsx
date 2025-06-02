import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { Company, Visit } from "../utils/types";
import { companyDataFixture, visitPartFixtures } from "../utils/fixtures";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { extractServiceDataFromVisits } from "../utils/serviceUtils";

type VisitPaidProps = {
  reservationName: string;
  visitData: Visit;
  companyData: Company;
  isPreview?: boolean;
};

export const VisitPaid = ({
  reservationName,
  visitData,
  companyData,
  isPreview = false,
}: VisitPaidProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Visit was paid"
      emailSubtitle={`Your visit for reservation no. ${reservationName} was successfully paid.`}
      companyData={companyData}
    >
      <VisitDataSection title="Visit data" visitData={visitData} />
      <ServiceDetailsSection
        services={extractServiceDataFromVisits([visitData])}
      />
      <CreateAccountSection isPreview={isPreview} />
    </EmailWrapper>
  );
};

VisitPaid.PreviewProps = {
  reservationName: "123456",
  visitData: {
    id: 1,
    status: "ACTIVE",
    paymentStatus: "PAID",
    visitParts: visitPartFixtures,
  },
  companyData: companyDataFixture,
  isPreview: true,
} as VisitPaidProps;

export default VisitPaid;
