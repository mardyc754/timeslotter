import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

export const ReservationCancelled = () => {
  return (
    <EmailWrapper
      emailTitle="Reservation was cancelled"
      emailSubtitle="The status of your reservation no. 12345 was changed to Cancelled."
    >
      <ReservationCodeSection />
      <ServiceDetailsSection />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

export default ReservationCancelled;
