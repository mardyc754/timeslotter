import { NavbarButton } from "../buttons/NavbarButton";

type FooterButtonsProps = {
  showRegistrationButton?: boolean;
};

const FooterButtons = ({ showRegistrationButton }: FooterButtonsProps) => {
  return (
    <div className="flex w-full flex-col items-center justify-center p-10 sm:flex-row sm:justify-evenly">
      <NavbarButton href="/order-service">Order service</NavbarButton>
      <NavbarButton href="/check-reservation">Check reservation</NavbarButton>
      {showRegistrationButton && (
        <NavbarButton href="/register">Registration</NavbarButton>
      )}
    </div>
  );
};

export default FooterButtons;
