import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";
import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

export const VisitDataChanged = () => {
  return (
    <EmailWrapper
      emailTitle="Visit data changed"
      emailSubtitle="The data for the visit has changed."
    >
      <VisitDataSection title="New visit data" />
      <VisitDataSection title="Old visit data" />

      <ReservationCodeSection />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

export default VisitDataChanged;
