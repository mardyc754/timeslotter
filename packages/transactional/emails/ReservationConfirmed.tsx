import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ClientDataSection } from "../components/ClientDataSection";
import { CreateAccountSection } from "../components/CreateAccountSection";
import { EmailWrapper } from "../components/EmailWrapper";

import { Client, Company, FrequencyValue, Visit } from "../utils/types";
import { extractServiceDataFromVisits } from "../utils/serviceUtils";
import {
  getFrequencyDescription,
  getStartEndDateFromVisits,
} from "../utils/reservationUtils";
import {
  clientFixture,
  companyDataFixture,
  visitPartFixtures,
} from "../utils/fixtures";

type ReservationConfirmedProps = {
  reservationName: string;
  frequency: FrequencyValue;
  visits: Visit[];
  clientData: Client;
  companyData: Company;
};

export const ReservationConfirmed = ({
  reservationName,
  clientData,
  visits,
  frequency,
  companyData,
}: ReservationConfirmedProps) => {
  return (
    <EmailWrapper
      emailTitle="Reservation status changed"
      emailSubtitle={`Your reservation no. ${reservationName} changed the status to: Confirmed.`}
      companyData={companyData}
    >
      <ReservationCodeSection reservationName={reservationName} />
      <ServiceDetailsSection services={extractServiceDataFromVisits(visits)} />
      <ClientDataSection
        clientData={clientData}
        reservationData={{
          ...getStartEndDateFromVisits(visits),
          frequency: getFrequencyDescription(frequency),
        }}
      />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

ReservationConfirmed.PreviewProps = {
  reservationName: "123456",
  frequency: "ONCE",
  visits: [
    {
      id: 1,
      visitParts: visitPartFixtures,
    },
  ],
  clientData: clientFixture,
  companyData: companyDataFixture,
} as ReservationConfirmedProps;

export default ReservationConfirmed;
