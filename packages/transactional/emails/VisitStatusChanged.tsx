import { EmailWrapper } from "../components/EmailWrapper";
import { VisitDataSection } from "../components/VisitDataSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

export const VisitStatusChanged = () => {
  return (
    <EmailWrapper
      emailTitle="Visit status changed"
      emailSubtitle="Your visit changed status to Confirmed."
    >
      <VisitDataSection title="Visit data" />
      <ServiceDetailsSection />
      <ReservationCodeSection />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

export default VisitStatusChanged;
