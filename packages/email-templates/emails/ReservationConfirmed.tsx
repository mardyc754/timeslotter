import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ClientDataSection } from "../components/ClientDataSection";
import { CreateAccountSection } from "../components/CreateAccountSection";
import { EmailWrapper } from "../components/EmailWrapper";

import { Client, Company, Frequency, Visit } from "../utils/types";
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
  frequency: Frequency;
  visits: Visit[];
  clientData: Client;
  companyData: Company;
  isPreview?: boolean;
};

export const ReservationConfirmed = ({
  reservationName,
  clientData,
  visits,
  frequency,
  companyData,
  isPreview = false,
}: ReservationConfirmedProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Reservation status changed"
      emailSubtitle={`Your reservation no. ${reservationName} changed the status to: Confirmed.`}
      companyData={companyData}
    >
      <ReservationCodeSection
        reservationName={reservationName}
        isPreview={isPreview}
      />
      <ServiceDetailsSection services={extractServiceDataFromVisits(visits)} />
      <ClientDataSection
        clientData={clientData}
        reservationData={{
          ...getStartEndDateFromVisits(visits),
          frequency: getFrequencyDescription(frequency),
        }}
        isPreview={isPreview}
      />
      <CreateAccountSection isPreview={isPreview} />
    </EmailWrapper>
  );
};

ReservationConfirmed.PreviewProps = {
  reservationName: "123456",
  frequency: {
    id: 1,
    reoccurrence: 1,
    name: "Monthly",
    reoccurrenceType: "MONTH",
    discountPercentage: 10,
  },
  visits: [
    {
      id: 1,
      status: "ACTIVE",
      paymentStatus: "PAID",
      visitParts: visitPartFixtures,
    },
  ],
  clientData: clientFixture,
  companyData: companyDataFixture,
  isPreview: true,
} as ReservationConfirmedProps;

export default ReservationConfirmed;
