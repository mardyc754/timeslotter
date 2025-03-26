import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { Client, Company, Visit } from "../utils/types";
import {
  clientFixture,
  companyDataFixture,
  visitPartFixtures,
} from "../utils/fixtures";

type VisitPartCancelledProps = {
  reservationName: string;
  visitData: Visit;
  clientData: Client;
  companyData: Company;
};

export const VisitPartCancelled = ({
  reservationName,
  visitData,
  clientData,
  companyData,
}: VisitPartCancelledProps) => {
  return (
    <EmailWrapper
      emailTitle="Visit cancelled"
      emailSubtitle={`The visit for reservation no. ${reservationName} was cancelled.`}
      companyData={companyData}
    >
      <ReservationCodeSection reservationName={reservationName} />
      <VisitDataSection title="Cancelled visit data" visitData={visitData} />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

VisitPartCancelled.PreviewProps = {
  reservationName: "123456",
  visitData: {
    id: 1,
    visitParts: visitPartFixtures,
  },
  clientData: clientFixture,
  companyData: companyDataFixture,
} as VisitPartCancelledProps;

export default VisitPartCancelled;
