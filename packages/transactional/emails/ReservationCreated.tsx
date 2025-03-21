import { ReservationCodeSection } from "../components/ReservationCodeSection";
import { ServiceDetailsSection } from "../components/ServiceDetailsSection";
import { ClientDataSection } from "../components/ClientDataSection";
import { CreateAccountSection } from "../components/CreateAccountSection";

import { EmailWrapper } from "../components/EmailWrapper";

export const ReservationCreated = () => {
  return (
    <EmailWrapper
      emailTitle="Reservation was created"
      emailSubtitle="The reservation was created successfully."
    >
      <ReservationCodeSection />
      <ServiceDetailsSection />
      <ClientDataSection />
      <CreateAccountSection />
    </EmailWrapper>
  );
};

export default ReservationCreated;
