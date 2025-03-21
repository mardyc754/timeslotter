import { EmailWrapper } from "../components/EmailWrapper";
import { VisitDataSection } from "../components/VisitDataSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

export const VisitCancelled = () => {
  return (
    <EmailWrapper
      emailTitle="Visit cancelled"
      emailSubtitle="Your visit was cancelled."
    >
      <VisitDataSection title="Visit data" />
      <ServiceDetailsSection />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

export default VisitCancelled;
