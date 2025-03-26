import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ClientDataSection } from "../components/ClientDataSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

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

type ReservationCancelledProps = {
  reservationName: string;
  frequency: FrequencyValue;
  visits: Visit[];
  clientData: Client;
  companyData: Company;
};

export const ReservationCancelled = ({
  reservationName,
  clientData,
  visits,
  frequency,
  companyData,
}: ReservationCancelledProps) => {
  return (
    <EmailWrapper
      emailTitle="Reservation was cancelled"
      emailSubtitle={`The status of your reservation no. ${reservationName} was changed to Cancelled.`}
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

ReservationCancelled.PreviewProps = {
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
} as ReservationCancelledProps;

export default ReservationCancelled;
