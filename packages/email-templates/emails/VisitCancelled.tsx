import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { Company, Visit } from "../utils/types";
import {
  clientFixture,
  companyDataFixture,
  visitPartFixtures,
} from "../utils/fixtures";

type VisitCancelledProps = {
  reservationName: string;
  visitData: Visit;
  companyData: Company;
  isPreview?: boolean;
};

export const VisitCancelled = ({
  reservationName,
  visitData,
  companyData,
  isPreview = false,
}: VisitCancelledProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Visit cancelled"
      emailSubtitle={`Your visit for reservation no. ${reservationName} was cancelled.`}
      companyData={companyData}
    >
      <ReservationCodeSection
        reservationName={reservationName}
        isPreview={isPreview}
      />
      <VisitDataSection title="Cancelled visit data" visitData={visitData} />
      <CreateAccountSection isPreview={isPreview} />
    </EmailWrapper>
  );
};

VisitCancelled.PreviewProps = {
  reservationName: "123456",
  visitData: {
    id: 1,
    visitParts: visitPartFixtures,
  },
  clientData: clientFixture,
  companyData: companyDataFixture,
  isPreview: true,
} as VisitCancelledProps;

export default VisitCancelled;
