import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { Company, Visit } from "../utils/types";
import { companyDataFixture, visitPartFixtures } from "../utils/fixtures";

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
      <ReservationCodeSection
        reservationName={reservationName}
        isPreview={isPreview}
      />
      <VisitDataSection title="Visit data" visitData={visitData} />
      <CreateAccountSection isPreview={isPreview} />
    </EmailWrapper>
  );
};

VisitStatusChanged.PreviewProps = {
  reservationName: "123456",
  visitData: {
    id: 1,
    visitParts: visitPartFixtures,
  },
  companyData: companyDataFixture,
  newStatus: "Confirmed",
  isPreview: true,
} as VisitStatusChangedProps;

export default VisitStatusChanged;
