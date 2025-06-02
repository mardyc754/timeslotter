import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";

import { CreateAccountSection } from "../components/CreateAccountSection";

import { Company, Visit } from "../utils/types";
import { companyDataFixture, visitPartFixtures } from "../utils/fixtures";
import { extractServiceDataFromVisits } from "../utils/serviceUtils";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";

type VisitStatusChangedProps = {
  reservationName: string;
  visitData: Visit;
  companyData: Company;
  newStatus: string;
  isPreview?: boolean;
};

export const VisitStatusChanged = ({
  reservationName,
  visitData,
  companyData,
  newStatus,
  isPreview = false,
}: VisitStatusChangedProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Visit status changed"
      emailSubtitle={`Your visit for reservation no. ${reservationName} changed status to: ${newStatus}.`}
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

VisitStatusChanged.PreviewProps = {
  reservationName: "123456",
  visitData: {
    id: 1,
    status: "ACTIVE",
    paymentStatus: "PAID",
    visitParts: visitPartFixtures,
  },
  companyData: companyDataFixture,
  newStatus: "Confirmed",
  isPreview: true,
} as VisitStatusChangedProps;

export default VisitStatusChanged;
