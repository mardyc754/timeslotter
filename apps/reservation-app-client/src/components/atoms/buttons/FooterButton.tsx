import { robotoBold } from '@/settings/fontSetting';

type FooterButtonProps = {
  name: string;
  onClick?: VoidFunction;
};

export const FooterButton = ({ name, onClick }: FooterButtonProps) => {
  return (
    <button
      className={`${robotoBold.className} text-primary-foreground text-base`}
      onClick={onClick}
    >
      {name}
    </button>
  );
};
