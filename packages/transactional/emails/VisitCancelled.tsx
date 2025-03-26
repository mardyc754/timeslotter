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
};

export const VisitCancelled = ({
  reservationName,
  visitData,
  companyData,
}: VisitCancelledProps) => {
  return (
    <EmailWrapper
      emailTitle="Visit cancelled"
      emailSubtitle={`Your visit for reservation no. ${reservationName} was cancelled.`}
      companyData={companyData}
    >
      <ReservationCodeSection reservationName={reservationName} />
      <VisitDataSection title="Cancelled visit data" visitData={visitData} />
      <CreateAccountSection />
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
} as VisitCancelledProps;

export default VisitCancelled;
