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

type VisitDataChangedProps = {
  reservationName: string;
  newVisitData: Visit;
  oldVisitData: Visit;
  clientData: Client;
  companyData: Company;
};

export const VisitDataChanged = ({
  reservationName,
  newVisitData,
  oldVisitData,
  companyData,
}: VisitDataChangedProps) => {
  return (
    <EmailWrapper
      emailTitle="Visit data changed"
      emailSubtitle={`The data for reservation no. ${reservationName} has been updated.`}
      companyData={companyData}
    >
      <ReservationCodeSection reservationName={reservationName} />
      <VisitDataSection title="New visit data" visitData={newVisitData} />
      <VisitDataSection title="Old visit data" visitData={oldVisitData} />
      <CreateAccountSection />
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

  clientData: clientFixture,
  companyData: companyDataFixture,
} as VisitDataChangedProps;

export default VisitDataChanged;
