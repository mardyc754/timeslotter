import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { VisitDataSection } from "../components/VisitDataSection";
import { EmailWrapper } from "../components/EmailWrapper";

export const VisitPartCancelled = () => {
  return (
    <EmailWrapper
      emailTitle="Visit cancelled"
      emailSubtitle="The visit was cancelled."
    >
      <VisitDataSection title="Visit data" />
      <ServiceDetailsSection hideTotalPrice />
    </EmailWrapper>
  );
};

export default VisitPartCancelled;
