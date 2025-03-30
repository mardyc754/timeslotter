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
};

export const VisitPartCancelled = ({
  reservationName,
  visitData,
  companyData,
}: VisitPartCancelledProps) => {
  return (
    <EmailWrapper
      emailTitle="Visit cancelled"
      emailSubtitle={`The visit for reservation no. ${reservationName} was cancelled.`}
      companyData={companyData}
    >
      <ReservationCodeSection reservationName={reservationName} />
      <VisitPartDataSection
        title="Cancelled visit data"
        visitPart={visitData}
      />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

VisitPartCancelled.PreviewProps = {
  reservationName: "123456",
  visitData: visitPartFixtures[0],
  companyData: companyDataFixture,
} as VisitPartCancelledProps;

export default VisitPartCancelled;
