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

type VisitStatusChangedProps = {
  reservationName: string;
  visitData: Visit;
  clientData: Client;
  companyData: Company;
  newStatus: string;
};

export const VisitStatusChanged = ({
  reservationName,
  visitData,
  companyData,
  newStatus,
}: VisitStatusChangedProps) => {
  return (
    <EmailWrapper
      emailTitle="Visit status changed"
      emailSubtitle={`Your visit for reservation no. ${reservationName} changed status to: ${newStatus}.`}
      companyData={companyData}
    >
      <ReservationCodeSection reservationName={reservationName} />
      <VisitDataSection title="Visit data" visitData={visitData} />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

VisitStatusChanged.PreviewProps = {
  reservationName: "123456",
  visitData: {
    id: 1,
    visitParts: visitPartFixtures,
  },
  clientData: clientFixture,
  companyData: companyDataFixture,
  newStatus: "Confirmed",
} as VisitStatusChangedProps;

export default VisitStatusChanged;
