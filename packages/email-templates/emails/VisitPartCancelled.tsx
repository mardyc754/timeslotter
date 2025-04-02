import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { Company, VisitPart } from "../utils/types";
import { companyDataFixture, visitPartFixtures } from "../utils/fixtures";
import { VisitPartDataSection } from "../components/VisitPartDataSection";

type VisitPartCancelledProps = {
  reservationName: string;
  visitData: VisitPart;
  companyData: Company;
  isPreview?: boolean;
};

export const VisitPartCancelled = ({
  reservationName,
  visitData,
  companyData,
  isPreview = false,
}: VisitPartCancelledProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Visit cancelled"
      emailSubtitle={`The visit for reservation no. ${reservationName} was cancelled.`}
      companyData={companyData}
    >
      <ReservationCodeSection
        reservationName={reservationName}
        isPreview={isPreview}
      />
      <VisitPartDataSection
        title="Cancelled visit data"
        visitPart={visitData}
      />
      <CreateAccountSection isPreview={isPreview} />
    </EmailWrapper>
  );
};

VisitPartCancelled.PreviewProps = {
  reservationName: "123456",
  visitData: visitPartFixtures[0],
  companyData: companyDataFixture,
  isPreview: true,
} as VisitPartCancelledProps;

export default VisitPartCancelled;
