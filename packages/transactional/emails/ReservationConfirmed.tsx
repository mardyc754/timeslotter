import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ClientDataSection } from "../components/ClientDataSection";
import { CreateAccountSection } from "../components/CreateAccountSection";
import { EmailWrapper } from "../components/EmailWrapper";

export const ReservationConfirmed = () => {
  return (
    <EmailWrapper
      emailTitle="Reservation status changed"
      emailSubtitle="Your reservation no. 123456 changed the status to: Confirmed."
    >
      <ReservationCodeSection />
      <ServiceDetailsSection />
      <ClientDataSection />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

export default ReservationConfirmed;
