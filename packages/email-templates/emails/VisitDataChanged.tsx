import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { Company, Visit } from "../utils/types";
import { companyDataFixture, visitPartFixtures } from "../utils/fixtures";

type VisitDataChangedProps = {
  reservationName: string;
  newVisitData: Visit;
  oldVisitData: Visit;
  companyData: Company;
  isPreview?: boolean;
};

export const VisitDataChanged = ({
  reservationName,
  newVisitData,
  oldVisitData,
  companyData,
  isPreview = false,
}: VisitDataChangedProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Visit data changed"
      emailSubtitle={`The data for reservation no. ${reservationName} has been updated.`}
      companyData={companyData}
    >
      <ReservationCodeSection
        reservationName={reservationName}
        isPreview={isPreview}
      />
      <VisitDataSection title="New visit data" visitData={newVisitData} />
      <VisitDataSection title="Old visit data" visitData={oldVisitData} />
      <CreateAccountSection isPreview={isPreview} />
    </EmailWrapper>
  );
};

VisitDataChanged.PreviewProps = {
  reservationName: "123456",
  newVisitData: {
    id: 1,
    visitParts: visitPartFixtures,
  },

  oldVisitData: {
    id: 2,
    visitParts: visitPartFixtures,
  },
  companyData: companyDataFixture,
  isPreview: true,
} as VisitDataChangedProps;

export default VisitDataChanged;
