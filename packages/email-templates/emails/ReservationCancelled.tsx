import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ClientDataSection } from "../components/ClientDataSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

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

type ReservationCancelledProps = {
  reservationName: string;
  frequency: Frequency;
  visits: Visit[];
  clientData: Client;
  companyData: Company;
  isPreview?: boolean;
};

export const ReservationCancelled = ({
  reservationName,
  clientData,
  visits,
  frequency,
  companyData,
  isPreview = false,
}: ReservationCancelledProps) => {
  return (
    <EmailWrapper
      isPreview={isPreview}
      emailTitle="Reservation was cancelled"
      emailSubtitle={`The status of your reservation no. ${reservationName} was changed to Cancelled.`}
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

ReservationCancelled.PreviewProps = {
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
      status: "CANCELLED",
      paymentStatus: "PAID",
      visitParts: visitPartFixtures,
    },
  ],
  clientData: clientFixture,
  companyData: companyDataFixture,
  isPreview: true,
} as ReservationCancelledProps;

export default ReservationCancelled;
